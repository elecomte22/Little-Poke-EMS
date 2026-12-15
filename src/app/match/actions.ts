"use server";

import { revalidatePath } from "next/cache";
import { requireProfile } from "@/lib/session";

// Saves a finished matching round as an attempt. Score = pairs / (pairs + mistakes).
export async function recordMatch(certId: string, pairs: number, mistakes: number, seconds: number) {
  const { supabase, userId } = await requireProfile();
  const score = pairs / Math.max(pairs + mistakes, 1);
  const xp = Math.max(pairs * 5 - mistakes * 2, 5);
  const finished = new Date();
  const { error } = await supabase.from("attempts").insert({
    user_id: userId, cert_id: certId, mode: "matching",
    started_at: new Date(finished.getTime() - seconds * 1000).toISOString(),
    finished_at: finished.toISOString(), score, xp,
  });
  revalidatePath("/dashboard");
  return error ? { error: error.message } : { xp };
}
