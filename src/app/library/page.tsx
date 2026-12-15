import { Suspense } from "react";
import Link from "next/link";
import { getOptionalProfile } from "@/lib/session";
import { supabaseConfigured } from "@/lib/supabase/env";
import { youtubeId } from "@/lib/content";
import { SetupNotice } from "@/components/setup-notice";
import { AddVideoForm } from "./add-video-form";
import { moderateVideo } from "./actions";
import type { MediaItem, MediaTopic } from "@/lib/types";

function VideoCard({ item }: { item: MediaItem }) {
  const id = youtubeId(item.url);
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white">
      {id && (
        <div className="aspect-video">
          <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${id}`} title={item.title}
            loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        </div>
      )}
      <div className="p-3">
        <p className="text-sm font-medium">{item.title}</p>
        {item.channel && <p className="text-xs text-muted">{item.channel}</p>}
      </div>
    </div>
  );
}

async function LibraryContent({ searchParams }: PageProps<"/library">) {
  const { topic: topicParam } = await searchParams;
  const { supabase, userId, profile } = await getOptionalProfile();
  const isAdmin = Boolean(profile?.is_admin);
  const [{ data: topics }, { data: items }] = await Promise.all([
    supabase.from("media_topics").select("*").order("sort_order").returns<MediaTopic[]>(),
    supabase.from("media_items").select("*").order("created_at").returns<MediaItem[]>(),
  ]);
  const all = topics ?? [];
  const roots = all.filter((t) => !t.parent_id && t.slug !== "channels");
  const channelsTopic = all.find((t) => t.slug === "channels");
  const current = roots.find((t) => t.slug === topicParam) ?? roots[0];
  const subs = all.filter((t) => t.parent_id === current?.id);
  const approved = (items ?? []).filter((i) => i.approved);
  const pending = (items ?? []).filter((i) => !i.approved);
  const channels = approved.filter((i) => i.topic_id === channelsTopic?.id);
  const formTopics = roots.flatMap((r) => all.filter((t) => t.parent_id === r.id).map((t) => ({ id: t.id, label: `${r.name} › ${t.name}` })));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Video library</h1>
        <p className="text-muted">Hand-picked EMS educators, organized by topic.</p>
      </div>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Featured channels</h2>
        <div className="flex flex-wrap gap-2">
          {channels.map((c) => (
            <a key={c.id} href={c.url} target="_blank" rel="noopener noreferrer" title={c.description ?? ""}
              className="rounded-full border border-line bg-white px-3 py-1 text-sm hover:border-brand">{c.title}</a>
          ))}
        </div>
      </section>

      <nav className="flex flex-wrap gap-2 border-b border-line pb-3">
        {roots.map((t) => (
          <Link key={t.id} href={`/library?topic=${t.slug}`}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${t.id === current?.id ? "bg-brand text-white" : "hover:bg-white"}`}>
            {t.name}
          </Link>
        ))}
      </nav>

      <div className="space-y-6">
        {subs.map((s) => {
          const here = approved.filter((i) => i.topic_id === s.id);
          const videos = here.filter((i) => i.item_type === "video");
          const links = here.filter((i) => i.item_type !== "video");
          return (
            <section key={s.id} className="card space-y-3">
              <h2 className="font-semibold">{s.name}</h2>
              {videos.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {videos.map((v) => <VideoCard key={v.id} item={v} />)}
                </div>
              )}
              {links.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {links.map((l) => (
                    <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer"
                      className="rounded-lg border border-line px-3 py-1.5 text-sm hover:border-brand">
                      ▶ {l.channel ?? l.title}
                    </a>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {isAdmin && pending.length > 0 && (
        <section className="card space-y-3">
          <h2 className="font-semibold">Suggestions waiting for review</h2>
          {pending.map((p) => (
            <form key={p.id} action={moderateVideo} className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
              <input type="hidden" name="id" value={p.id} />
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium underline">{p.title}</a>
              <div className="flex gap-2">
                <button name="action" value="approve" className="btn py-1">Approve</button>
                <button name="action" value="delete" className="btn-ghost py-1">Remove</button>
              </div>
            </form>
          ))}
        </section>
      )}

      {userId ? (
        <section className="card space-y-3">
          <h2 className="font-semibold">{isAdmin ? "Add a video" : "Suggest a video"}</h2>
          <AddVideoForm topics={formTopics} isAdmin={isAdmin} />
        </section>
      ) : (
        <p className="text-sm text-muted"><Link href="/login" className="underline">Sign in</Link> to suggest videos.</p>
      )}
    </div>
  );
}

export default function LibraryPage(props: PageProps<"/library">) {
  if (!supabaseConfigured) return <SetupNotice />;
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <LibraryContent {...props} />
    </Suspense>
  );
}
