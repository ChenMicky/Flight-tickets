<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- This is a static Vite + React SPA (no SSR, no server functions). `vite build` writes `dist/`; `vercel.json` rewrites every path to `/index.html` so client-side routes resolve.
- Routes live in `src/router.tsx` (React Router): `/`, `/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password` (lands from the Supabase reset email; must stay in Supabase Auth's redirect URL allow list), and `/app` (private).
- Keep account state in one root AccountProvider subscriber so navigation and cache invalidation stay synchronized.
- Place private pages under the `RequireAccount` layout route, and read private data with the browser Supabase client so the signed-in user's RLS scope applies.
- Supabase config comes from `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`, inlined at build time.
