# SHARQ

SHARQ is a premium video-sharing frontend prototype built with React, TypeScript, and Vite. The current project preserves the existing UI and demo interactions while adding a configuration-safe backend integration layer for Supabase Auth and Cloudflare Stream.

## Current status

The app is intentionally built to be safe when credentials are missing:

- Supabase auth is prepared behind environment checks.
- Login and registration use real Supabase Auth only when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are present.
- Account pages are protected by a route guard that relies on the current session state.
- Upload actions remain local-preview only until the server-side Cloudflare upload endpoint is configured.
- Demo data and localStorage remain in place so the UI continues to operate without backend credentials.

## Required environment variables

Create a `.env.local` file with the following values before enabling real auth or uploads:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
VITE_CLOUDFLARE_STREAM_API_URL=/api/cloudflare/stream-upload
```

Keep the real values out of Git. The repository already ignores `.env` and `.env.*` except for `.env.example`.

## Supabase setup

1. Create a new Supabase project.
2. Open the project dashboard and copy the Project URL and anon/public key.
3. Add those values to `.env.local`.
4. Apply the SQL migrations in `supabase/migrations` to the project database.
5. Configure authentication providers in Supabase, then test email/password sign-up and sign-in.
6. Ensure Row Level Security is enabled and test the public/private access rules.

## Database migration

The migration file `supabase/migrations/20261019000000_create_sharq_schema.sql` creates the following tables:

- profiles
- videos
- comments
- video_likes
- follows
- saved_videos
- video_views

The schema includes keys, indexes, unique constraints, and Row Level Security policies consistent with the app requirements.

## Cloudflare Stream setup

The frontend includes a safe wrapper in `src/services/cloudflareStream.ts` that calls a server-side endpoint, never exposing Cloudflare tokens in the browser. To complete the upload flow:

1. Set up a secure backend endpoint (for example, Cloudflare Pages Function, Vercel server, or another authenticated API).
2. Use the server to create signed direct-upload URLs against the Cloudflare Stream API.
3. Store metadata in Supabase after upload processing succeeds.
4. Only mark a video as published after the upload, processing, and approval flow completes.
5. Keep `VITE_CLOUDFLARE_STREAM_API_URL` as the only frontend variable.

## Development

```bash
npm install
npm run dev -- --host 0.0.0.0
```

## Validation

```bash
npm run lint
npm run build
```

## Next required step

To finish the real backend integration, the project still needs:

- a configured Supabase project with the migration applied,
- real auth env values in `.env.local`,
- a server-side Cloudflare Stream upload route, and
- deployment of the authenticated backend endpoint that issues signed upload URLs.

Without those credentials, the current code is intentionally safe and will not fabricate successful API responses.
