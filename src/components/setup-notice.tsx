export function SetupNotice() {
  return (
    <div className="card mx-auto max-w-lg space-y-2">
      <h1 className="text-xl font-bold">Database not connected yet</h1>
      <p className="text-sm text-muted">
        Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> to
        <code> .env.local</code> (see README) to turn on accounts.
      </p>
    </div>
  );
}
