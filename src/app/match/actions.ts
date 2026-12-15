"use server";

import { revalidatePath } from "next/cache";
import { requireProfile } from "@/lib/session";
import { buildReward, getStats } from "@/lib/stats";
import { EMPTY_STATS, type Reward } from "@/lib/gamify";

// Saves a finished matching round as an attempt. Score = pairs / (pairs + mistakes).
export async function recordMatch(certId: string, pairs: number, mistakes: number, seconds: number): Promise<{ error?: string; xp?: number; reward?: Reward }> {
  const { supabase, userId } = await requireProfile();
  const score = pairs / Math.max(pairs + mistakes, 1);
  // 5 XP per pair, minus 2 per mistake (minimum 5), +15 for a flawless round.
  const xp = Math.max(pairs * 5 - mistakes * 2, 5) + (mistakes === 0 ? 15 : 0);
  const finished = new Date();
  const before = (await getStats(supabase, userId)) ?? EMPTY_STATS;
  const { error } = await supabase.from("attempts").insert({
    user_id: userId, cert_id: certId, mode: "matching",
    started_at: new Date(finished.getTime() - seconds * 1000).toISOString(),
    finished_at: finished.toISOString(), score, xp,
  });
  if (error) return { error: error.message };
  const after = (await getStats(supabase, userId)) ?? before;
  revalidatePath("/dashboard");
  revalidatePath("/u/[username]", "page");
  return { xp, reward: buildReward(before, after, xp) };
}
