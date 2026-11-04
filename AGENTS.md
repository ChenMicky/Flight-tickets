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

- Keep account state in one root AccountProvider subscriber so navigation and cache invalidation stay synchronized.
- Place private pages under the client-only authenticated layout and fetch private profiles through authenticated server functions so both pages and data enforce account access.
- Attach Supabase bearer tokens through the project function middleware so protected data requests retain the caller's RLS scope.
