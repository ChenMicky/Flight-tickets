# Screenshot to Pixel

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4e8a15a4-bfd6-4d6d-8127-1c94b3367d69).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploying (static SPA on Vercel)

The app is a plain Vite + React single-page app. `npm run build` (or `bun run build`) writes static files to `dist/`.
`vercel.json` sets the Vite framework preset, `dist` as the output directory, and rewrites all paths to `/index.html`
so deep links like `/app` load the SPA and are routed client-side.

Set these in the Vercel project's environment variables (they are inlined at build time):

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

## Backend (Supabase)

The app uses its own Supabase project (`mipxdhpisytcbfrzzkfd`), not Lovable Cloud.
`src/integrations/supabase/client.ts` creates the single Supabase client from
`import.meta.env.VITE_SUPABASE_URL` and `import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY`
(the `sb_publishable_*` key, which replaces the old anon key). Local values live in `.env`.
Database schema, RLS and the `profiles` trigger are in `supabase/migrations/`.
