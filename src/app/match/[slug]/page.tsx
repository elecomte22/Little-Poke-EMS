import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireProfile } from "@/lib/session";
import { MatchGame } from "./match-game";
import { shuffle } from "@/lib/shuffle";
import type { MatchingPair, MatchingSet } from "@/lib/types";

async function MatchContent({ params }: PageProps<"/match/[slug]">) {
  const { slug } = await params;
  const { supabase } = await requireProfile();
  const { data: set } = await supabase.from("matching_sets").select("*").eq("slug", slug).maybeSingle<MatchingSet>();
  if (!set) notFound();
  const { data: pairs } = await supabase.from("matching_pairs").select("id, term, match")
    .eq("set_id", set.id).order("sort_order").returns<MatchingPair[]>();
  return (
    <div className="space-y-4">
      <Link href="/match" className="text-sm text-muted hover:text-ink">← All matching games</Link>
      <MatchGame certId={set.cert_id} title={set.title} pairs={shuffle(pairs ?? [])} matchOrder={shuffle(pairs ?? [])} />
    </div>
  );
}

export default function MatchPage(props: PageProps<"/match/[slug]">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <MatchContent {...props} />
    </Suspense>
  );
}
