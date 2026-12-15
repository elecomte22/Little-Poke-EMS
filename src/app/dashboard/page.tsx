import { Suspense } from "react";
import Link from "next/link";
import { requireProfile } from "@/lib/session";
import { DomainBars } from "@/components/domain-bars";
import { daysUntil } from "@/lib/dates";
import type { Domain, DomainProgress } from "@/lib/types";
import { getStats } from "@/lib/stats";
import { EMPTY_STATS } from "@/lib/gamify";
import { LevelCard } from "@/components/level-card";
import { BadgeGrid } from "@/components/badge-grid";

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

  const [{ data: domains }, { data: progress }, { count: attempts }, { count: due }, statsRow] = await Promise.all([
    supabase.from("domains").select("*").eq("cert_id", certId).order("sort_order").returns<Domain[]>(),
    supabase.from("domain_progress").select("*").eq("user_id", userId).eq("cert_id", certId).returns<DomainProgress[]>(),
    supabase.from("attempts").select("id", { count: "exact", head: true }).eq("user_id", userId),
    supabase.from("review_queue").select("question_id", { count: "exact", head: true })
      .eq("user_id", userId).lte("due_at", new Date().toISOString()),
    getStats(supabase, userId),
  ]);
  const stats = statsRow ?? EMPTY_STATS;

  const answered = (progress ?? []).reduce((s, p) => s + p.answered, 0);
  const correct = (progress ?? []).reduce((s, p) => s + p.correct, 0);
  const daysLeft = profile.exam_date ? daysUntil(profile.exam_date) : null;

  const tiles = [
    ["Questions answered", answered.toString()],
    ["Overall accuracy", answered ? `${Math.round((correct / answered) * 100)}%` : "–"],
    ["Quizzes taken", String(attempts ?? 0)],
    ["Day streak", stats.current_streak ? `🔥 ${stats.current_streak}` : "0"],
    ["Days to exam", daysLeft !== null && daysLeft >= 0 ? String(daysLeft) : "–"],
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {profile.display_name}</h1>
        <p className="text-muted">Studying for {certId}</p>
      </div>
      <LevelCard stats={stats} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
        {tiles.map(([label, value]) => (
          <div key={label} className="card p-4">
            <div className="text-2xl font-bold">{value}</div>
            <div className="text-xs text-muted">{label}</div>
          </div>
        ))}
      </div>
      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Badges</h2>
          <Link href="/leaderboard" className="text-sm font-medium text-brand">Leaderboards →</Link>
        </div>
        <BadgeGrid stats={stats} />
      </div>
      <div className="card space-y-4">
        <h2 className="font-semibold">Progress by exam domain</h2>
        <DomainBars domains={domains ?? []} progress={progress ?? []} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["/quiz", "Quizzes and exams", "Quick quizzes, domain drills and weighted practice exams."],
          ["/study", "Study modules", "Short lessons by exam domain with level-up quizzes."],
          ["/match", "Matching games", "Drugs, rhythms, signs and triage against the clock."],
          ["/library", "Video library", "EMS educators organized by topic."],
        ].map(([href, title, body]) => (
          <Link key={href} href={href} className="card block p-5 hover:border-brand">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-muted">{body}</p>
          </Link>
        ))}
      </div>
      {(due ?? 0) > 0 && (
        <div className="card flex items-center justify-between">
          <div>
            <h2 className="font-semibold">{due} missed questions due for review</h2>
            <p className="text-sm text-muted">Spaced review helps misses stick.</p>
          </div>
          <Link href={`/quiz/play?review=1&count=${due}`} className="btn">Review now</Link>
        </div>
      )}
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
