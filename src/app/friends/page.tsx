import { Suspense } from "react";
import Form from "next/form";
import Link from "next/link";
import { requireProfile } from "@/lib/session";
import { FriendButton } from "@/components/friend-button";
import { MAX_RESULTS, MIN_QUERY, cleanQuery, nameFilters } from "@/lib/people-search";

type F = { requester_id: string; addressee_id: string; status: "pending" | "accepted" };
type P = { id: string; username: string | null; display_name: string | null };

function PersonName({ person }: { person: P }) {
  const name = person.display_name ?? person.username ?? "Unnamed user";
  return person.username
    ? <Link href={`/u/${person.username}`} className="min-w-0 break-words font-medium">{name} <span className="text-muted">@{person.username}</span></Link>
    : <span className="min-w-0 break-words font-medium">{name}</span>;
}

async function FriendsContent({ searchParams }: Pick<PageProps<"/friends">, "searchParams">) {
  const query = cleanQuery((await searchParams).q);
  const { supabase, userId } = await requireProfile();
  const { data: links } = await supabase.from("friendships").select("requester_id, addressee_id, status").returns<F[]>();
  const otherId = (f: F) => (f.requester_id === userId ? f.addressee_id : f.requester_id);
  const ids = (links ?? []).map(otherId);
  const { data: people } = ids.length
    ? await supabase.from("profiles").select("id, username, display_name").in("id", ids).returns<P[]>()
    : { data: [] as P[] };
  const friendIds = (links ?? []).filter((f) => f.status === "accepted").map(otherId);
  const statusWith = (id: string) => {
    const link = (links ?? []).find((f) => otherId(f) === id);
    if (!link) return "none";
    if (link.status === "accepted") return "friends";
    return link.requester_id === userId ? "outgoing" : "incoming";
  };

  const filters = nameFilters(query);
  const searching = query.length >= MIN_QUERY && filters.length > 0;
  let results: P[] = [];
  let searchFailed = false;
  if (searching) {
    // Admins can read every profile, so ask for searchable ones explicitly.
    let search = supabase.from("profiles").select("id, username, display_name").neq("id", userId)
      .or(friendIds.length ? `visibility.eq.public,and(visibility.eq.friends,id.in.(${friendIds.join(",")}))` : "visibility.eq.public");
    for (const filter of filters) search = search.or(filter);
    const { data, error } = await search.order("display_name").order("id").limit(MAX_RESULTS + 1).returns<P[]>();
    results = data ?? [];
    searchFailed = Boolean(error);
  }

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
        <p className="text-muted">Search by name, or find people on the <Link href="/leaderboard" className="underline">leaderboard</Link>.</p>
      </div>
      <section className="card space-y-3">
        <h2 className="font-semibold">Find people</h2>
        <Form action="/friends" role="search" className="flex gap-2">
          <input key={query} type="search" name="q" defaultValue={query} minLength={MIN_QUERY} maxLength={60} required
            aria-label="Search by name or username" placeholder="Name or username" autoComplete="off" className="input min-w-0 flex-1" />
          <button className="btn">Search</button>
        </Form>
        {query && (
          <div className="space-y-2" aria-live="polite">
            {!searching ? <p className="text-sm text-muted">Type at least {MIN_QUERY} letters or numbers.</p>
              : searchFailed ? <p className="text-sm text-muted">Search didn&apos;t work. Please try again.</p>
              : results.length ? (
                <ul className="divide-y divide-line">
                  {results.slice(0, MAX_RESULTS).map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-3 py-2">
                      <PersonName person={p} />
                      <span className="shrink-0"><FriendButton userId={p.id} status={statusWith(p.id)} /></span>
                    </li>
                  ))}
                </ul>
              ) : <p className="text-sm text-muted">No one found for &quot;{query}&quot;. People with private profiles don&apos;t show up in search.</p>}
            {results.length > MAX_RESULTS && <p className="text-sm text-muted">Showing the first {MAX_RESULTS}. Add more of the name to narrow it down.</p>}
            <Link href="/friends" className="text-sm underline">Clear search</Link>
          </div>
        )}
      </section>
      {groups.map(([title, list, status]) => (
        <section key={title} className="card space-y-2">
          <h2 className="font-semibold">{title}</h2>
          {list.length ? (
            <ul className="divide-y divide-line">
              {list.map((f) => {
                const p = who(otherId(f));
                return (
                  <li key={otherId(f)} className="flex items-center justify-between py-2">
                    {p ? <PersonName person={p} /> : <span className="text-muted">Private profile</span>}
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

export default function FriendsPage({ searchParams }: PageProps<"/friends">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <FriendsContent searchParams={searchParams} />
    </Suspense>
  );
}
