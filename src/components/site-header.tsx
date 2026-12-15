import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/env";
import { signOut } from "@/app/login/actions";

export async function SiteHeader() {
  let signedIn = false;
  if (supabaseConfigured) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    signedIn = Boolean(data?.claims);
  }
  return (
    <header className="border-b border-line bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold">
          <span className="text-brand">Little Poke</span> EMS
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-sm font-medium">
          <Link href="/study">Study</Link>
          {signedIn && <Link href="/quiz">Quiz</Link>}
          {signedIn && <Link href="/match">Match</Link>}
          <Link href="/library">Videos</Link>
          <Link href="/leaderboard">Leaders</Link>
          {signedIn ? (
            <>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/friends">Friends</Link>
              <Link href="/profile">Profile</Link>
              <form action={signOut}>
                <button className="btn-ghost py-1">Sign out</button>
              </form>
            </>
          ) : (
            <Link href="/login" className="btn py-1">Sign in</Link>
          )}
        </div>
      </nav>
    </header>
  );
}
