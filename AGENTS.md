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

- Render the shared header and footer once in the root route around Outlet; leaf routes only render their content so every public page has consistent navigation.
- Keep named content areas on dedicated file routes and use TanStack Link for internal CTAs; shared pageHead provides unique metadata without duplicated boilerplate.
- Use AppLogo for branding inside illustrated phone screens so changing the official asset updates every app screen consistently.
