import { Suspense } from "react";
import Link from "next/link";
import { requireProfile } from "@/lib/session";
import { FriendButton } from "@/components/friend-button";

type F = { requester_id: string; addressee_id: string; status: "pending" | "accepted" };
type P = { id: string; username: string | null; display_name: string | null };

async function FriendsContent() {
  const { supabase, userId } = await requireProfile();
  const { data: links } = await supabase.from("friendships").select("requester_id, addressee_id, status").returns<F[]>();
  const otherId = (f: F) => (f.requester_id === userId ? f.addressee_id : f.requester_id);
  const ids = (links ?? []).map(otherId);
  const { data: people } = ids.length
    ? await supabase.from("profiles").select("id, username, display_name").in("id", ids).returns<P[]>()
    : { data: [] as P[] };
  const who = (id: string) => (people ?? []).find((p) => p.id === id);

  const groups: [string, F[], "incoming" | "outgoing" | "friends"][] = [
    ["Requests for you", (links ?? []).filter((f) => f.status === "pending" && f.addressee_id === userId), "incoming"],
    ["Friends", (links ?? []).filter((f) => f.status === "accepted"), "friends"],
    ["Sent requests", (links ?? []).filter((f) => f.status === "pending" && f.requester_id === userId), "outgoing"],
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Friends</h1>
        <p className="text-muted">Find people on the <Link href="/leaderboard" className="underline">leaderboard</Link> and add them from their profile.</p>
      </div>
      {groups.map(([title, list, status]) => (
        <section key={title} className="card space-y-2">
          <h2 className="font-semibold">{title}</h2>
          {list.length ? (
            <ul className="divide-y divide-line">
              {list.map((f) => {
                const p = who(otherId(f));
                return (
                  <li key={otherId(f)} className="flex items-center justify-between py-2">
                    {p?.username
                      ? <Link href={`/u/${p.username}`} className="font-medium">{p.display_name ?? p.username} <span className="text-muted">@{p.username}</span></Link>
                      : <span className="text-muted">Private profile</span>}
                    <FriendButton userId={otherId(f)} status={status} />
                  </li>
                );
              })}
            </ul>
          ) : <p className="text-sm text-muted">None yet.</p>}
        </section>
      ))}
    </div>
  );
}

export default function FriendsPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <FriendsContent />
    </Suspense>
  );
}
