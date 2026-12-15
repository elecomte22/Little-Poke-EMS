import type { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/types";

type Client = Awaited<ReturnType<typeof createClient>>;

export const DEFAULT_CERT = "PARAMEDIC";

// Certifications that have at least one published module.
export async function certsWithContent(supabase: Client) {
  const { data } = await supabase.from("modules").select("cert_id");
  return [...new Set((data ?? []).map((r) => r.cert_id as string))];
}

// Pick which cert's content to show: the one asked for, else the profile's goal, else the default.
export function pickCert(available: string[], requested?: string | null, profile?: Profile | null) {
  for (const c of [requested, profile?.target_cert_id, profile?.current_cert_id]) {
    if (c && available.includes(c)) return c;
  }
  return available.includes(DEFAULT_CERT) ? DEFAULT_CERT : (available[0] ?? DEFAULT_CERT);
}

export function youtubeId(url: string) {
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  return m?.[1] ?? null;
}
