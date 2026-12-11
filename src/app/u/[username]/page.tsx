import { Suspense } from "react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/env";
import type { Profile } from "@/lib/types";

async function PublicProfilePageContent({ params }: PageProps<"/u/[username]">) {
  if (!supabaseConfigured) notFound();
  const { username } = await params;
  const supabase = await createClient();
  // RLS only returns this row if the profile is public, a friend's, or your own.
  const { data: profile } = await supabase
    .from("profiles").select("*").eq("username", username.toLowerCase()).maybeSingle<Profile>();
  if (!profile) notFound();

  const { data: verified } = await supabase
    .from("license_verifications").select("cert_id").eq("user_id", profile.id).eq("status", "verified");

  return (
    <div className="card space-y-3">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-2xl font-bold text-white">
          {(profile.display_name ?? profile.username ?? "?").slice(0, 1).toUpperCase()}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{profile.display_name}</h1>
          <p className="text-muted">@{profile.username}{profile.agency ? ` · ${profile.agency}` : ""}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 text-sm">
        {profile.current_cert_id && <span className="rounded-full border border-line px-3 py-1">{profile.current_cert_id}</span>}
        {profile.target_cert_id && <span className="rounded-full border border-line px-3 py-1">Studying for {profile.target_cert_id}</span>}
        {(verified ?? []).map((v) => (
          <span key={v.cert_id} className="rounded-full bg-ok px-3 py-1 text-white">Verified {v.cert_id}</span>
        ))}
      </div>
      {profile.bio && <p>{profile.bio}</p>}
    </div>
  );
}

export default function PublicProfilePage(props: PageProps<"/u/[username]">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <PublicProfilePageContent {...props} />
    </Suspense>
  );
}
