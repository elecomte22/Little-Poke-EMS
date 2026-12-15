import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOptionalProfile } from "@/lib/session";
import { supabaseConfigured } from "@/lib/supabase/env";
import { LessonBody } from "@/components/lesson-body";
import type { MatchingSet, Module } from "@/lib/types";

async function ModuleContent({ params }: PageProps<"/study/[slug]">) {
  const { slug } = await params;
  const { supabase, userId } = await getOptionalProfile();
  const { data: mod } = await supabase.from("modules").select("*").eq("slug", slug).maybeSingle<Module>();
  if (!mod) notFound();

  const [{ count }, { data: sets }, { data: domain }] = await Promise.all([
    supabase.from("questions").select("id", { count: "exact", head: true }).eq("module_id", mod.id),
    supabase.from("matching_sets").select("*").eq("module_id", mod.id).returns<MatchingSet[]>(),
    mod.domain_id
      ? supabase.from("domains").select("name").eq("id", mod.domain_id).maybeSingle<{ name: string }>()
      : Promise.resolve({ data: null }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <Link href={`/study?cert=${mod.cert_id}`} className="text-sm text-muted hover:text-ink">← All modules</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-brand">{mod.cert_id} · {domain?.name}</p>
        <h1 className="text-3xl font-bold">{mod.title}</h1>
        <p className="mt-1 text-muted">{mod.summary}</p>
      </div>
      <article className="card"><LessonBody body={mod.body} /></article>
      <div className="card flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-semibold">Level up</h2>
          <p className="text-sm text-muted">{count ?? 0} questions on this module, with explanations after each one.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(sets ?? []).map((s) => (
            <Link key={s.id} href={`/match/${s.slug}`} className="btn-ghost">Match: {s.title}</Link>
          ))}
          <Link href={userId ? `/quiz/play?module=${mod.slug}` : "/login"} className="btn">
            {userId ? "Take the quiz" : "Sign in to take the quiz"}
          </Link>
        </div>
      </div>
      <p className="text-xs text-muted">
        Alpha content. Always follow your local protocols and medical direction.
      </p>
    </div>
  );
}

export default function ModulePage(props: PageProps<"/study/[slug]">) {
  if (!supabaseConfigured) notFound();
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <ModuleContent {...props} />
    </Suspense>
  );
}
