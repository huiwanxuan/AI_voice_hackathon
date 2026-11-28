<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application rules
- Keep canonical story scenes and multilingual reading data in `src/lib/story.ts` so the reader and map share a single ordered journey.
- Load the paper-turn library dynamically inside the reader effect because its browser rendering must not execute during SSR.
- Use StPageFlip for page physics; the requested Papermorph repository is a content-authoring skill, not a page-turn runtime library.
- Keep media as Lovable asset pointers and all presentation tokens in `src/styles.css` so artwork and styling remain consistent.
- Keep Inworld calls in validated server functions with private runtime credentials; use the documented `/llm/v1alpha/models` catalog because `/v1/models` is not served.
- Complete omitted story languages through the shared language-completion helper with one validated translation request per missing language; this preserves existing personalized text and bounds retries.
- Generate long stories in ordered four-scene batches through the shared batch helper to bound multilingual response size without losing canonical scenes.
- Keep Live transport and its persistent hook intact, with read-only canonical-scene delegation and same-origin upgrade checks; stop capture immediately and drain final usage on call end.
