# Little Poke EMS (alpha)

Study app for EMR, EMT, AEMT, Paramedic and IBSC (CCP-C, FP-C, TP-C, CP-C) exams.
Built with Next.js 16, Tailwind CSS 4 and Supabase.

## What's in this build (step 2: foundation)

- Email/password and Google sign-in, sign-out, protected pages
- Profiles: display name, username, current and target cert, exam date, agency, bio
- Profile visibility: public and searchable (default), friends-only, or private
- License verification requests (admin approves against the NREMT/IBSC public lookup)
- Progress dashboard with accuracy by exam domain
- Public profile pages at `/u/<username>` with verified badges
- Lessons, quizzes and matching games for EMR, EMT, AEMT and Paramedic (in `content/`, bundled by `scripts/build-content-json.mjs`)
- Database schema for questions, answer choices, literature, attempts, spaced review,
  peer flagging (auto-hide after 3 red flags when red > 30%), friendships and the media library

## Set up

1. Create a free project at https://supabase.com.
2. In the Supabase SQL editor, run the files in `supabase/migrations/` in order, then `supabase/seed.sql`.
3. Copy `.env.example` to `.env.local` and fill in the project URL and publishable key.
4. `npm install` then `npm run dev`, and open http://localhost:3000.
5. To make yourself an admin, run in the SQL editor:
   `update profiles set is_admin = true where id = (select id from auth.users where email = 'you@example.com');`

Google sign-in also needs the Google provider turned on under Supabase Authentication > Providers.

Not affiliated with or endorsed by NREMT or IBSC.
