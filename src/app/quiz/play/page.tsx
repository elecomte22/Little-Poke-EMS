import { Suspense } from "react";
import { requireProfile } from "@/lib/session";
import { certsWithContent, pickCert } from "@/lib/content";
import { shuffle } from "@/lib/shuffle";
import { QuizRunner } from "../quiz-runner";
import type { QuizMode } from "../actions";
import type { Domain, Question } from "@/lib/types";

const SELECT = "id, cert_id, domain_id, module_id, stem, explanation, difficulty, question_choices(id, label, is_correct, rationale, sort_order)";
const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : undefined);

// Picks questions in proportion to each domain's exam weight (midpoint of the published range).
function weightedPick(pool: Question[], domains: Domain[], count: number) {
  const byDomain = new Map<string, Question[]>();
  for (const q of shuffle(pool)) byDomain.set(q.domain_id ?? "", [...(byDomain.get(q.domain_id ?? "") ?? []), q]);
  const picked: Question[] = [];
  for (const d of domains) {
    const share = ((Number(d.weight_min ?? 0) + Number(d.weight_max ?? 0)) / 2) / 100;
    picked.push(...(byDomain.get(d.id) ?? []).slice(0, Math.round(count * share)));
  }
  const rest = shuffle(pool.filter((q) => !picked.includes(q)));
  return shuffle([...picked, ...rest].slice(0, count));
}

async function PlayContent({ searchParams }: PageProps<"/quiz/play">) {
  const sp = await searchParams;
  const { supabase, userId, profile } = await requireProfile();
  const certs = await certsWithContent(supabase);
  const cert = pickCert(certs, one(sp.cert), profile);
  const exam = one(sp.mode) === "exam";
  const count = Math.min(Math.max(Number(one(sp.count)) || 10, 5), 150);
  const moduleSlug = one(sp.module);
  const domainId = one(sp.domain);
  const review = one(sp.review) === "1";

  let title = exam ? `${cert} practice exam` : `${cert} quiz`;
  let mode: QuizMode = exam ? "practice_exam" : "custom";
  let query = supabase.from("questions").select(SELECT).eq("cert_id", cert);

  if (moduleSlug) {
    const { data: mod } = await supabase.from("modules").select("id, title, cert_id").eq("slug", moduleSlug).maybeSingle();
    if (mod) {
      query = supabase.from("questions").select(SELECT).eq("module_id", mod.id);
      title = `Level up: ${mod.title}`;
      mode = "level_up";
    }
  } else if (review) {
    const { data: due } = await supabase.from("review_queue").select("question_id")
      .eq("user_id", userId).lte("due_at", new Date().toISOString());
    query = query.in("id", (due ?? []).map((d) => d.question_id));
    title = "Review missed questions";
  } else if (domainId) {
    const { data: d } = await supabase.from("domains").select("name").eq("id", domainId).maybeSingle();
    query = query.eq("domain_id", domainId);
    if (d) title = `${cert}: ${d.name}`;
  }

  const [{ data: pool }, { data: domains }] = await Promise.all([
    query.returns<Question[]>(),
    supabase.from("domains").select("*").eq("cert_id", cert).order("sort_order").returns<Domain[]>(),
  ]);
  const all = pool ?? [];
  const chosen = exam && !moduleSlug && !domainId && !review
    ? weightedPick(all, domains ?? [], count)
    : shuffle(all).slice(0, moduleSlug ? all.length : count);
  const questions = chosen.map((q) => ({ ...q, question_choices: shuffle(q.question_choices) }));

  return <QuizRunner certId={cert} mode={mode} title={title} questions={questions} tutor={!exam} />;
}

export default function PlayPage(props: PageProps<"/quiz/play">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading questions...</p>}>
      <PlayContent {...props} />
    </Suspense>
  );
}
