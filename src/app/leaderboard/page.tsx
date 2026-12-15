import { Suspense } from "react";
import Link from "next/link";
import { getOptionalProfile } from "@/lib/session";
import { certsWithContent } from "@/lib/content";
import { supabaseConfigured } from "@/lib/supabase/env";
import { SetupNotice } from "@/components/setup-notice";
import { levelFor } from "@/lib/gamify";

type Row = { rank: number; user_id: string; username: string; display_name: string | null; xp: number; is_me: boolean };
const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : undefined);
const MEDALS = ["🥇", "🥈", "🥉"];

function Tab({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} className={`rounded-full border px-3 py-1 text-sm ${active ? "border-brand bg-brand text-white" : "border-line bg-white hover:bg-paper"}`}>
      {children}
    </Link>
  );
}

async function LeaderboardContent({ searchParams }: PageProps<"/leaderboard">) {
  const sp = await searchParams;
  const scope = one(sp.scope) === "friends" ? "friends" : "all";
  const period = one(sp.period) === "all" ? "all" : "week";
  const { supabase, userId } = await getOptionalProfile();
  const certs = await certsWithContent(supabase);
  const exam = certs.includes(one(sp.exam) ?? "") ? one(sp.exam)! : null;

  const { data } = await supabase.rpc("leaderboard", {
    scope, cert: exam, days: period === "week" ? 7 : null, max_rows: 100,
  });
  const rows = (data ?? []) as Row[];
  const href = (p: Partial<{ scope: string; period: string; exam: string | null }>) => {
    const q = new URLSearchParams({ scope, period, ...(exam ? { exam } : {}) });
    for (const [k, v] of Object.entries(p)) {
      if (v) q.set(k, v);
      else q.delete(k);
    }
    return `/leaderboard?${q}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Leaderboards</h1>
        <p className="text-muted">XP earned from quizzes, practice exams and matching games.</p>
      </div>
      <div className="card space-y-3 p-4">
        <div className="flex flex-wrap gap-2">
          <Tab href={href({ scope: "all" })} active={scope === "all"}>Everyone</Tab>
          <Tab href={href({ scope: "friends" })} active={scope === "friends"}>Friends</Tab>
          <span className="mx-1 w-px bg-line" />
          <Tab href={href({ period: "week" })} active={period === "week"}>This week</Tab>
          <Tab href={href({ period: "all" })} active={period === "all"}>All time</Tab>
        </div>
        <div className="flex flex-wrap gap-2">
          <Tab href={href({ exam: null })} active={!exam}>All exams</Tab>
          {certs.map((c) => <Tab key={c} href={href({ exam: c })} active={exam === c}>{c}</Tab>)}
        </div>
      </div>

      {scope === "friends" && !userId && (
        <p className="card text-muted"><Link href="/login" className="underline">Sign in</Link> to see your friends leaderboard.</p>
      )}

      <ol className="card divide-y divide-line p-0">
        {rows.map((r) => {
          const lv = levelFor(r.xp);
          return (
            <li key={r.user_id} className={`flex items-center gap-4 px-5 py-3 ${r.is_me ? "bg-amber-50" : ""}`}>
              <span className="w-8 text-center text-lg font-bold">{MEDALS[r.rank - 1] ?? r.rank}</span>
              <Link href={`/u/${r.username}`} className="min-w-0 flex-1">
                <p className="truncate font-medium">{r.display_name ?? r.username}{r.is_me && <span className="text-muted"> (you)</span>}</p>
                <p className="text-xs text-muted">@{r.username} · Level {lv.level} {lv.rank}</p>
              </Link>
              <span className="font-semibold">{r.xp.toLocaleString()} XP</span>
            </li>
          );
        })}
        {!rows.length && (
          <li className="px-5 py-6 text-center text-muted">
            {scope === "friends" ? "No XP from you or your friends yet in this view." : "No XP earned in this view yet. Be the first!"}
          </li>
        )}
      </ol>
      {scope === "friends" && userId && (
        <p className="text-sm text-muted">Add friends from their profile page, or manage requests on <Link href="/friends" className="underline">Friends</Link>.</p>
      )}
      <p className="text-xs text-muted">Private profiles are not shown. Friends-only profiles appear only to their friends.</p>
    </div>
  );
}

export default function LeaderboardPage(props: PageProps<"/leaderboard">) {
  if (!supabaseConfigured) return <SetupNotice />;
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <LeaderboardContent {...props} />
    </Suspense>
  );
}
