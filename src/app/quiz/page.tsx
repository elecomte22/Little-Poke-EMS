import { Suspense } from "react";
import Link from "next/link";
import { requireProfile } from "@/lib/session";
import { certsWithContent, pickCert } from "@/lib/content";
import { CertTabs } from "@/components/cert-tabs";
import type { Domain } from "@/lib/types";

async function QuizHome({ searchParams }: PageProps<"/quiz">) {
  const { cert: requested } = await searchParams;
  const { supabase, userId, profile } = await requireProfile();
  const certs = await certsWithContent(supabase);
  const cert = pickCert(certs, typeof requested === "string" ? requested : null, profile);

  const [{ data: domains }, { data: qs }, { count: due }] = await Promise.all([
    supabase.from("domains").select("*").eq("cert_id", cert).order("sort_order").returns<Domain[]>(),
    supabase.from("questions").select("domain_id").eq("cert_id", cert),
    supabase.from("review_queue").select("question_id", { count: "exact", head: true })
      .eq("user_id", userId).lte("due_at", new Date().toISOString()),
  ]);
  const total = qs?.length ?? 0;
  // Only offer exam lengths the bank can fill.
  const examSizes = [25, 50, 75, 100].filter((n) => n <= total);
  const inDomain = (id: string) => (qs ?? []).filter((q) => q.domain_id === id).length;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Quizzes and practice exams</h1>
        <p className="text-muted">{total} {cert} questions in the bank.</p>
        <CertTabs certs={certs} current={cert} basePath="/quiz" />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card space-y-3">
          <h2 className="font-semibold">Quick quiz</h2>
          <p className="text-sm text-muted">10 mixed questions with the answer and explanation after each one.</p>
          <Link href={`/quiz/play?cert=${cert}&count=10`} className="btn w-full">Start</Link>
        </div>
        <form action="/quiz/play" className="card space-y-3">
          <h2 className="font-semibold">Practice exam</h2>
          <p className="text-sm text-muted">Weighted by NREMT domain. No feedback until the end.</p>
          <input type="hidden" name="cert" value={cert} />
          <input type="hidden" name="mode" value="exam" />
          <select name="count" className="input" defaultValue={examSizes.includes(50) ? 50 : examSizes[0]}>
            {examSizes.map((n) => <option key={n} value={n}>{n} questions</option>)}
          </select>
          <button className="btn w-full">Start exam</button>
        </form>
        <div className="card space-y-3">
          <h2 className="font-semibold">Review missed</h2>
          <p className="text-sm text-muted">{due ?? 0} questions due. Misses come back on a spaced schedule.</p>
          {due ? <Link href={`/quiz/play?review=1&count=${due}`} className="btn w-full">Review now</Link>
               : <button className="btn w-full" disabled>Nothing due</button>}
        </div>
      </div>

      <div className="card space-y-3">
        <h2 className="font-semibold">Quiz one domain</h2>
        <ul className="divide-y divide-line">
          {(domains ?? []).map((d) => (
            <li key={d.id} className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium">{d.name}</p>
                <p className="text-xs text-muted">{inDomain(d.id)} questions{d.weight_min ? ` · ${d.weight_min}–${d.weight_max}% of exam` : ""}</p>
              </div>
              {inDomain(d.id) > 0
                ? <Link href={`/quiz/play?cert=${cert}&domain=${d.id}&count=10`} className="btn-ghost py-1">Quiz</Link>
                : <span className="text-xs text-muted">Coming soon</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function QuizPage(props: PageProps<"/quiz">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <QuizHome {...props} />
    </Suspense>
  );
}
