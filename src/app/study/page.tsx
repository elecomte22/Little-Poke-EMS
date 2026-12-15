import { Suspense } from "react";
import Link from "next/link";
import { getOptionalProfile } from "@/lib/session";
import { certsWithContent, pickCert } from "@/lib/content";
import { supabaseConfigured } from "@/lib/supabase/env";
import { SetupNotice } from "@/components/setup-notice";
import { CertTabs } from "@/components/cert-tabs";
import type { Domain, Module } from "@/lib/types";

async function StudyContent({ searchParams }: PageProps<"/study">) {
  const { cert: requested } = await searchParams;
  const { supabase, profile } = await getOptionalProfile();
  const certs = await certsWithContent(supabase);
  const cert = pickCert(certs, typeof requested === "string" ? requested : null, profile);
  const goal = profile?.target_cert_id ?? profile?.current_cert_id;

  const [{ data: domains }, { data: modules }, { data: counts }] = await Promise.all([
    supabase.from("domains").select("*").eq("cert_id", cert).order("sort_order").returns<Domain[]>(),
    supabase.from("modules").select("id, slug, cert_id, domain_id, title, summary, sort_order")
      .eq("cert_id", cert).order("sort_order").returns<Module[]>(),
    supabase.from("questions").select("module_id").eq("cert_id", cert),
  ]);
  const qCount = (id: string) => (counts ?? []).filter((c) => c.module_id === id).length;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Study modules</h1>
        <p className="text-muted">Short lessons organized by exam domain, each with a level-up quiz.</p>
        {goal && goal !== cert && !certs.includes(goal) && (
          <p className="text-sm text-muted">{goal} content is coming. Paramedic content is shown for now.</p>
        )}
        <CertTabs certs={certs} current={cert} basePath="/study" />
      </div>
      {(domains ?? []).map((d) => {
        const list = (modules ?? []).filter((m) => m.domain_id === d.id);
        if (!list.length) return null;
        return (
          <section key={d.id} className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">{d.name}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {list.map((m) => (
                <Link key={m.id} href={`/study/${m.slug}`} className="card block p-5 hover:border-brand">
                  <h3 className="font-semibold">{m.title}</h3>
                  <p className="mt-1 text-sm text-muted">{m.summary}</p>
                  <p className="mt-3 text-xs font-medium text-brand">{qCount(m.id)} quiz questions</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
      {!modules?.length && <p className="card text-muted">No modules yet.</p>}
    </div>
  );
}

export default function StudyPage(props: PageProps<"/study">) {
  if (!supabaseConfigured) return <SetupNotice />;
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <StudyContent {...props} />
    </Suspense>
  );
}
