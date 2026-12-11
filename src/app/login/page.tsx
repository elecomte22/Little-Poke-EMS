import { Suspense } from "react";
import { supabaseConfigured } from "@/lib/supabase/env";
import { AuthForm } from "./auth-form";
import { SetupNotice } from "@/components/setup-notice";

async function LoginPageContent({ searchParams }: PageProps<"/login">) {
  if (!supabaseConfigured) return <SetupNotice />;
  const sp = await searchParams;
  const mode = sp.mode === "signup" ? "signup" : "signin";
  const next = typeof sp.next === "string" ? sp.next : "/dashboard";
  return <AuthForm mode={mode} next={next} />;
}

export default function LoginPage(props: PageProps<"/login">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading...</p>}>
      <LoginPageContent {...props} />
    </Suspense>
  );
}
