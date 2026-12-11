"use server";

import { revalidatePath } from "next/cache";
import { requireProfile } from "@/lib/session";

export type FormState = { error?: string; ok?: string };

const nullable = (v: FormDataEntryValue | null) => {
  const s = typeof v === "string" ? v.trim() : "";
  return s === "" ? null : s;
};

export async function updateProfile(_: FormState, formData: FormData): Promise<FormState> {
  const { supabase, userId } = await requireProfile();
  const username = nullable(formData.get("username"))?.toLowerCase() ?? null;
  if (username && !/^[a-z0-9_]{3,24}$/.test(username)) {
    return { error: "Username must be 3-24 letters, numbers or underscores." };
  }
  const visibility = String(formData.get("visibility"));
  const { error } = await supabase
    .from("profiles")
    .update({
      username,
      display_name: nullable(formData.get("display_name")),
      bio: nullable(formData.get("bio")),
      agency: nullable(formData.get("agency")),
      current_cert_id: nullable(formData.get("current_cert_id")),
      target_cert_id: nullable(formData.get("target_cert_id")),
      exam_date: nullable(formData.get("exam_date")),
      visibility: ["public", "friends", "private"].includes(visibility) ? visibility : "public",
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);
  if (error) return { error: error.code === "23505" ? "That username is taken." : error.message };
  revalidatePath("/", "layout");
  return { ok: "Profile saved." };
}

export async function submitVerification(_: FormState, formData: FormData): Promise<FormState> {
  const { supabase, userId } = await requireProfile();
  const cert_id = nullable(formData.get("cert_id"));
  const registry_number = nullable(formData.get("registry_number"));
  if (!cert_id || !registry_number) return { error: "Choose a level and enter your certification number." };
  const { error } = await supabase.from("license_verifications").insert({
    user_id: userId,
    cert_id,
    registry_number,
    expires_on: nullable(formData.get("expires_on")),
  });
  if (error) return { error: error.code === "23505" ? "You already submitted this level." : error.message };
  revalidatePath("/profile");
  return { ok: "Submitted. An admin will check it against the public registry." };
}
