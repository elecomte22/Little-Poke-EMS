"use client";

import { useActionState, useRef, useState } from "react";
import { submitVerification, updateProfile, type FormState } from "./actions";
import type { Certification, Profile, Verification } from "@/lib/types";
import { usernameFromDisplayName } from "@/lib/username";

function Status({ state }: { state: FormState }) {
  if (state.error) return <p className="text-sm text-brand">{state.error}</p>;
  if (state.ok) return <p className="text-sm text-ok">{state.ok}</p>;
  return null;
}

function CertSelect({ name, certs, value }: { name: string; certs: Certification[]; value: string | null }) {
  return (
    <select className="input" id={name} name={name} defaultValue={value ?? ""}>
      <option value="">Choose...</option>
      {certs.map((c) => (
        <option key={c.id} value={c.id}>{c.name} ({c.id})</option>
      ))}
    </select>
  );
}

export function ProfileForm({ profile, certs }: { profile: Profile; certs: Certification[] }) {
  const [state, action, pending] = useActionState(updateProfile, {});
  const displayNameRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const [usernameHint, setUsernameHint] = useState("");

  function matchDisplayName() {
    const username = usernameFromDisplayName(displayNameRef.current?.value ?? "");
    if (username && usernameRef.current) usernameRef.current.value = username;
    setUsernameHint(username ? "" : "Enter a display name with at least 3 letters or numbers first.");
  }

  return (
    <form action={action} className="card space-y-4">
      <h2 className="text-lg font-semibold">Your profile</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="display_name">Display name</label>
          <input ref={displayNameRef} className="input" id="display_name" name="display_name" defaultValue={profile.display_name ?? ""} />
        </div>
        <div>
          <label className="label" htmlFor="username">Username</label>
          <input ref={usernameRef} className="input" id="username" name="username" defaultValue={profile.username ?? ""} placeholder="medic_jane" />
          <button type="button" className="mt-1 text-sm font-semibold text-brand" onClick={matchDisplayName}>
            Match my display name
          </button>
          <p role="status" className="text-sm text-muted">{usernameHint}</p>
        </div>
        <div>
          <label className="label" htmlFor="current_cert_id">Current certification</label>
          <CertSelect name="current_cert_id" certs={certs} value={profile.current_cert_id} />
        </div>
        <div>
          <label className="label" htmlFor="target_cert_id">Studying for</label>
          <CertSelect name="target_cert_id" certs={certs} value={profile.target_cert_id} />
        </div>
        <div>
          <label className="label" htmlFor="exam_date">Exam date</label>
          <input className="input" id="exam_date" name="exam_date" type="date" defaultValue={profile.exam_date ?? ""} />
        </div>
        <div>
          <label className="label" htmlFor="agency">Agency (optional)</label>
          <input className="input" id="agency" name="agency" defaultValue={profile.agency ?? ""} />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="bio">Bio</label>
        <textarea className="input" id="bio" name="bio" rows={3} defaultValue={profile.bio ?? ""} />
      </div>
      <div>
        <label className="label" htmlFor="visibility">Who can see your profile</label>
        <select className="input" id="visibility" name="visibility" defaultValue={profile.visibility}>
          <option value="public">Everyone (searchable)</option>
          <option value="friends">Friends only</option>
          <option value="private">Only me</option>
        </select>
      </div>
      <Status state={state} />
      <button className="btn" disabled={pending}>{pending ? "Saving..." : "Save profile"}</button>
    </form>
  );
}

export function VerificationForm({ certs, verifications }: { certs: Certification[]; verifications: Verification[] }) {
  const [state, action, pending] = useActionState(submitVerification, {});
  return (
    <div className="card space-y-4">
      <div>
        <h2 className="text-lg font-semibold">License verification</h2>
        <p className="text-sm text-muted">
          Verified medics get a badge and can flag questions at or below their level.
        </p>
      </div>
      {verifications.length > 0 && (
        <ul className="space-y-1 text-sm">
          {verifications.map((v) => (
            <li key={v.cert_id} className="flex justify-between">
              <span>{v.cert_id} · #{v.registry_number}</span>
              <span className={v.status === "verified" ? "text-ok" : v.status === "rejected" ? "text-brand" : "text-muted"}>
                {v.status}
              </span>
            </li>
          ))}
        </ul>
      )}
      <form action={action} className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="cert_id">Level</label>
          <CertSelect name="cert_id" certs={certs} value={null} />
        </div>
        <div>
          <label className="label" htmlFor="registry_number">NREMT or IBSC number</label>
          <input className="input" id="registry_number" name="registry_number" />
        </div>
        <div>
          <label className="label" htmlFor="expires_on">Expires</label>
          <input className="input" id="expires_on" name="expires_on" type="date" />
        </div>
        <div className="sm:col-span-3 space-y-2">
          <Status state={state} />
          <button className="btn-ghost" disabled={pending}>{pending ? "Submitting..." : "Submit for verification"}</button>
        </div>
      </form>
    </div>
  );
}
