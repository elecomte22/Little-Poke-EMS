import { Suspense } from "react";
import Link from "next/link";
import { requireProfile } from "@/lib/session";
import { ProfileForm, VerificationForm } from "./profile-forms";
import type { Certification, Verification } from "@/lib/types";

async function ProfilePageContent() {
  const { supabase, userId, profile } = await requireProfile();
  const [{ data: certs }, { data: verifications }] = await Promise.all([
    supabase.from("certifications").select("*").order("sort_order").returns<Certification[]>(),
    supabase.from("license_verifications").select("cert_id,status,registry_number").eq("user_id", userId).returns<Verification[]>(),
  ]);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Profile</h1>
        {profile.username && <Link className="text-sm font-semibold text-brand" href={`/u/${profile.username}`}>View public profile</Link>}
      </div>
      <ProfileForm profile={profile} certs={certs ?? []} />
      <VerificationForm certs={certs ?? []} verifications={verifications ?? []} />
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <ProfilePageContent />
    </Suspense>
  );
}
