import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getOptionalProfile } from "@/lib/session";
import { supabaseConfigured } from "@/lib/supabase/env";
import { getStats } from "@/lib/stats";
import { LevelCard } from "@/components/level-card";
import { BadgeGrid } from "@/components/badge-grid";
import { FriendButton } from "@/components/friend-button";
import type { Profile } from "@/lib/types";

const MODE_LABEL: Record<string, string> = {
  practice_exam: "Practice exam", level_up: "Level-up quiz", custom: "Quiz", module: "Module quiz", matching: "Matching game",
};

async function PublicProfilePageContent({ params }: PageProps<"/u/[username]">) {
  if (!supabaseConfigured) notFound();
  const { username } = await params;
  const { supabase, userId: viewerId } = await getOptionalProfile();
  // RLS only returns this row if the profile is public, a friend's, or your own.
  const { data: profile } = await supabase
    .from("profiles").select("*").eq("username", username.toLowerCase()).maybeSingle<Profile>();
  if (!profile) notFound();

  const [{ data: verified }, stats, { data: link }] = await Promise.all([
    supabase.from("license_verifications").select("cert_id").eq("user_id", profile.id).eq("status", "verified"),
    getStats(supabase, profile.id),
    viewerId && viewerId !== profile.id
      ? supabase.from("friendships").select("requester_id, status")
          .or(`and(requester_id.eq.${viewerId},addressee_id.eq.${profile.id}),and(requester_id.eq.${profile.id},addressee_id.eq.${viewerId})`)
          .maybeSingle<{ requester_id: string; status: string }>()
      : Promise.resolve({ data: null }),
  ]);
  const isMe = viewerId === profile.id;
  const friendStatus = !link ? "none" : link.status === "accepted" ? "friends" : link.requester_id === viewerId ? "outgoing" : "incoming";
  const accuracy = stats && stats.answered ? Math.round((stats.correct / stats.answered) * 100) : null;

  return (
    <div className="space-y-6">
    <div className="card space-y-3">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-2xl font-bold text-white">
          {(profile.display_name ?? profile.username ?? "?").slice(0, 1).toUpperCase()}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{profile.display_name}</h1>
          <p className="text-muted">@{profile.username}{profile.agency ? ` · ${profile.agency}` : ""}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 text-sm">
        {profile.current_cert_id && <span className="rounded-full border border-line px-3 py-1">{profile.current_cert_id}</span>}
        {profile.target_cert_id && <span className="rounded-full border border-line px-3 py-1">Studying for {profile.target_cert_id}</span>}
        {(verified ?? []).map((v) => (
          <span key={v.cert_id} className="rounded-full bg-ok px-3 py-1 text-white">Verified {v.cert_id}</span>
        ))}
      </div>
      {profile.bio && <p>{profile.bio}</p>}
      {viewerId && !isMe && <FriendButton userId={profile.id} status={friendStatus} />}
    </div>
    {stats && (
      <>
        <LevelCard stats={stats} />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["Quizzes", stats.quizzes], ["Practice exams", stats.exams], ["Matching games", stats.games],
            ["Accuracy", accuracy === null ? "–" : `${accuracy}%`], ["Questions answered", stats.answered],
            ["Best streak", `${stats.best_streak} days`], ["Modules mastered", `${stats.modules_mastered}/${stats.modules_total}`],
            ["Exams passed", stats.exams_passed],
          ].map(([label, value]) => (
            <div key={String(label)} className="card p-4">
              <div className="text-xl font-bold">{typeof value === "number" ? value.toLocaleString() : value}</div>
              <div className="text-xs text-muted">{label}</div>
            </div>
          ))}
        </div>
        <section className="card space-y-3">
          <h2 className="font-semibold">Badges</h2>
          <BadgeGrid stats={stats} showLocked={isMe} />
        </section>
        {stats.recent.length > 0 && (
          <section className="card space-y-2">
            <h2 className="font-semibold">Recent activity</h2>
            <ul className="divide-y divide-line text-sm">
              {stats.recent.map((r, i) => (
                <li key={i} className="flex justify-between py-2">
                  <span>{MODE_LABEL[r.mode] ?? r.mode}{r.score !== null ? ` · ${Math.round(Number(r.score) * 100)}%` : ""}</span>
                  <span className="text-muted">+{r.xp} XP · {new Date(r.finished_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </>
    )}
    </div>
  );
}

export default function PublicProfilePage(props: PageProps<"/u/[username]">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <PublicProfilePageContent {...props} />
    </Suspense>
  );
}
