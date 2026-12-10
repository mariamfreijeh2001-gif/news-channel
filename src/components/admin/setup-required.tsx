export function SetupRequired() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <p className="text-kicker font-semibold uppercase tracking-kicker text-accent">Newsroom</p>
      <h1 className="mt-2 font-serif text-headline font-medium">The CMS needs a database</h1>
      <p className="mt-4 text-base text-ink-soft">
        The public site is running from the bundled seed content, but the newsroom (drafts, approvals, media, moderation) stores its data in Supabase. Set these variables and restart:
      </p>
      <pre className="mt-4 border border-rule bg-surface p-4 text-sm">{`NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SERVICE_ROLE_KEY=sb_secret_...
CONTENT_SOURCE=supabase`}</pre>
      <ol className="mt-4 list-decimal space-y-1 ps-5 text-sm text-ink-soft">
        <li>Apply the migrations in supabase/migrations (see docs/DEPLOYMENT.md).</li>
        <li>Load the seed with supabase/seed.sql (optional, imports the launch content as drafts).</li>
        <li>Create the first user in Supabase Auth; the first profile becomes admin automatically.</li>
      </ol>
    </main>
  );
}
