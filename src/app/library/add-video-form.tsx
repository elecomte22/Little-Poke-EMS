"use client";

import { useActionState } from "react";
import { addVideo, type MediaFormState } from "./actions";

type Topic = { id: string; label: string };

export function AddVideoForm({ topics, isAdmin }: { topics: Topic[]; isAdmin: boolean }) {
  const [state, action, pending] = useActionState<MediaFormState, FormData>(addVideo, {});
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="label" htmlFor="url">YouTube link</label>
        <input id="url" name="url" className="input" placeholder="https://www.youtube.com/watch?v=..." required />
      </div>
      <div>
        <label className="label" htmlFor="title">Title</label>
        <input id="title" name="title" className="input" required />
      </div>
      <div>
        <label className="label" htmlFor="channel">Channel (optional)</label>
        <input id="channel" name="channel" className="input" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="topic_id">Topic</label>
        <select id="topic_id" name="topic_id" className="input">
          {topics.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </div>
      <div className="flex items-center gap-3 sm:col-span-2">
        <button className="btn" disabled={pending}>{isAdmin ? "Add video" : "Suggest video"}</button>
        {state.error && <span className="text-sm text-brand">{state.error}</span>}
        {state.ok && <span className="text-sm text-ok">{state.ok}</span>}
      </div>
    </form>
  );
}
