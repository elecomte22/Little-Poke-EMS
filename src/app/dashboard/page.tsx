import { Suspense } from "react";
import Link from "next/link";
import { requireProfile } from "@/lib/session";
import { DomainBars } from "@/components/domain-bars";
import { daysUntil } from "@/lib/dates";
import type { Domain, DomainProgress } from "@/lib/types";

async function DashboardPageContent() {
  const { supabase, userId, profile } = await requireProfile();
  const certId = profile.target_cert_id ?? profile.current_cert_id;

  if (!certId) {
    return (
      <div className="card space-y-3">
        <h1 className="text-2xl font-bold">Welcome, {profile.display_name}</h1>
        <p className="text-muted">Pick the certification you are studying for to see your progress.</p>
        <Link href="/profile" className="btn">Set up your profile</Link>
      </div>
    );
  }

  const [{ data: domains }, { data: progress }, { count: attempts }] = await Promise.all([
    supabase.from("domains").select("*").eq("cert_id", certId).order("sort_order").returns<Domain[]>(),
    supabase.from("domain_progress").select("*").eq("user_id", userId).eq("cert_id", certId).returns<DomainProgress[]>(),
    supabase.from("attempts").select("id", { count: "exact", head: true }).eq("user_id", userId),
  ]);

  const answered = (progress ?? []).reduce((s, p) => s + p.answered, 0);
  const correct = (progress ?? []).reduce((s, p) => s + p.correct, 0);
  const daysLeft = profile.exam_date ? daysUntil(profile.exam_date) : null;

  const stats = [
    ["Questions answered", answered.toString()],
    ["Overall accuracy", answered ? `${Math.round((correct / answered) * 100)}%` : "–"],
    ["Quizzes taken", String(attempts ?? 0)],
    ["Days to exam", daysLeft !== null && daysLeft >= 0 ? String(daysLeft) : "–"],
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {profile.display_name}</h1>
        <p className="text-muted">Studying for {certId}</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="card p-4">
            <div className="text-2xl font-bold">{value}</div>
            <div className="text-xs text-muted">{label}</div>
          </div>
        ))}
      </div>
      <div className="card space-y-4">
        <h2 className="font-semibold">Progress by exam domain</h2>
        <DomainBars domains={domains ?? []} progress={progress ?? []} />
      </div>
      <div className="card flex items-center justify-between">
        <div>
          <h2 className="font-semibold">Practice exams and quizzes</h2>
          <p className="text-sm text-muted">Coming in the next build step.</p>
        </div>
        <button className="btn" disabled>Start a quiz</button>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <DashboardPageContent />
    </Suspense>
  );
}
