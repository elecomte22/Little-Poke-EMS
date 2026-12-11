"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, signInWithGoogle, signUp, type AuthState } from "./actions";

export function AuthForm({ mode, next }: { mode: "signin" | "signup"; next: string }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(
    mode === "signup" ? signUp : signIn,
    {},
  );
  const isSignup = mode === "signup";

  return (
    <div className="card mx-auto max-w-md space-y-5">
      <h1 className="text-2xl font-bold">{isSignup ? "Create your account" : "Welcome back"}</h1>
      <form action={action} className="space-y-4">
        <input type="hidden" name="next" value={next} />
        {isSignup && (
          <div>
            <label className="label" htmlFor="display_name">Name</label>
            <input className="input" id="display_name" name="display_name" required />
          </div>
        )}
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input className="input" id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div>
          <label className="label" htmlFor="password">Password</label>
          <input className="input" id="password" name="password" type="password" minLength={8}
            autoComplete={isSignup ? "new-password" : "current-password"} required />
        </div>
        {state.error && <p className="text-sm text-brand">{state.error}</p>}
        {state.message && <p className="text-sm text-ok">{state.message}</p>}
        <button className="btn w-full" disabled={pending}>
          {pending ? "Please wait..." : isSignup ? "Create account" : "Sign in"}
        </button>
      </form>
      <form action={signInWithGoogle}>
        <input type="hidden" name="next" value={next} />
        <button className="btn-ghost w-full">Continue with Google</button>
      </form>
      <p className="text-center text-sm text-muted">
        {isSignup ? "Already have an account? " : "New here? "}
        <Link className="font-semibold text-brand" href={isSignup ? "/login" : "/login?mode=signup"}>
          {isSignup ? "Sign in" : "Create one"}
        </Link>
      </p>
    </div>
  );
}
