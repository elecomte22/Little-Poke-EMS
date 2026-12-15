import type { createClient } from "@/lib/supabase/server";
import { EMPTY_STATS, levelFor, newlyEarned, type Reward, type Stats } from "@/lib/gamify";

type Client = Awaited<ReturnType<typeof createClient>>;

// Aggregated progress for a profile, or null if the caller may not see it.
export async function getStats(supabase: Client, userId: string): Promise<Stats | null> {
  const { data, error } = await supabase.rpc("profile_stats", { target: userId });
  if (error || !data) return null;
  return { ...EMPTY_STATS, ...(data as Partial<Stats>) };
}

export function buildReward(before: Stats, after: Stats, xp: number): Reward {
  return {
    xp,
    levelBefore: levelFor(before.xp).level,
    levelAfter: levelFor(after.xp).level,
    rank: levelFor(after.xp).rank,
    badges: newlyEarned(before, after),
    streak: after.current_streak,
  };
}
