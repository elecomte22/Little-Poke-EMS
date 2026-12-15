import { Suspense } from "react";
import Link from "next/link";
import { requireProfile } from "@/lib/session";
import { certsWithContent, pickCert } from "@/lib/content";
import { CertTabs } from "@/components/cert-tabs";
import type { MatchingSet } from "@/lib/types";

async function MatchHome({ searchParams }: PageProps<"/match">) {
  const { cert: requested } = await searchParams;
  const { supabase, profile } = await requireProfile();
  const certs = await certsWithContent(supabase);
  const cert = pickCert(certs, typeof requested === "string" ? requested : null, profile);
  const [{ data: sets }, { data: pairs }] = await Promise.all([
    supabase.from("matching_sets").select("*").eq("cert_id", cert).order("sort_order").returns<MatchingSet[]>(),
    supabase.from("matching_pairs").select("set_id"),
  ]);
  const size = (id: string) => (pairs ?? []).filter((p) => p.set_id === id).length;
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Matching games</h1>
        <p className="text-muted">Race the clock to pair drugs, rhythms, signs and more.</p>
        <CertTabs certs={certs} current={cert} basePath="/match" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {(sets ?? []).map((s) => (
          <Link key={s.id} href={`/match/${s.slug}`} className="card block p-5 hover:border-brand">
            <h2 className="font-semibold">{s.title}</h2>
            <p className="mt-1 text-sm text-muted">{s.description}</p>
            <p className="mt-3 text-xs font-medium text-brand">{size(s.id)} pairs</p>
          </Link>
        ))}
      </div>
      {!sets?.length && <p className="card text-muted">No matching games yet.</p>}
    </div>
  );
}

export default function MatchListPage(props: PageProps<"/match">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <MatchHome {...props} />
    </Suspense>
  );
}
