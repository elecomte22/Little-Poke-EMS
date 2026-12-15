"use server";

import { revalidatePath } from "next/cache";
import { requireProfile } from "@/lib/session";
import { youtubeId } from "@/lib/content";

export type MediaFormState = { error?: string; ok?: string };

// Anyone signed in can suggest a video. Admin additions are approved immediately.
export async function addVideo(_: MediaFormState, formData: FormData): Promise<MediaFormState> {
  const { supabase, userId, profile } = await requireProfile();
  const url = String(formData.get("url") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const topicId = String(formData.get("topic_id") ?? "") || null;
  const id = youtubeId(url);
  if (!id) return { error: "Paste a YouTube video link (youtube.com/watch?v=... or youtu.be/...)." };
  if (!title) return { error: "Add a title." };
  const { error } = await supabase.from("media_items").insert({
    kind: "youtube", item_type: "video", title, url: `https://www.youtube.com/watch?v=${id}`,
    channel: String(formData.get("channel") ?? "").trim() || null, topic_id: topicId,
    approved: profile.is_admin, suggested_by: userId,
  });
  if (error) return { error: error.code === "23505" ? "That video is already in the library." : error.message };
  revalidatePath("/library");
  return { ok: profile.is_admin ? "Video added." : "Thanks! An admin will review your suggestion." };
}

export async function moderateVideo(formData: FormData) {
  const { supabase, profile } = await requireProfile();
  if (!profile.is_admin) return;
  const id = String(formData.get("id"));
  if (formData.get("action") === "approve") await supabase.from("media_items").update({ approved: true }).eq("id", id);
  else await supabase.from("media_items").delete().eq("id", id);
  revalidatePath("/library");
}
