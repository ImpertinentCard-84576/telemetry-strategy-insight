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

- Wrap routed content in Framer Motion's user-preference mode so all portfolio animation respects reduced-motion settings.

- Case-study data lives in src/lib/case-studies.ts; both the Projects UI and the /api/ask assistant prompt read it, so answers stay grounded in what the page shows.
- public/portfolio.pdf is a pre-rendered file; regenerate it when case-study content changes.
