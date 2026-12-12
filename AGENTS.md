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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project architecture

- Keep institutional public pages in file-based routes and shared navigation in the root layout, so every section is independently shareable.
- Store editable research and organisation information in Lovable Cloud; render only published content publicly, so drafts remain private.
- Validate submissions and editorial changes with shared Zod schemas on both sides; server operations enforce administrator roles independently of page access.
- Keep administrator roles in user_roles, separate from profile data, to prevent self-assigned privileges.
- Applications enter pending review through insert-only grants and never provision membership accounts; review is an administrative decision only.
- Keep application and enquiry inboxes bounded to the latest 100 records per request to protect server memory.
- has_role intentionally uses a fixed-search-path SECURITY DEFINER function callable by authenticated users, so role policies avoid recursion; anonymous callers have no execute access.
- The opening network visual is illustrative, CDN-backed WebP with reserved dimensions and high fetch priority, to reduce first-screen transfer cost.

- Use fluid container gutters, clamped heading sizes and auto-fitting research cards (four-across on desktop so eight areas form even rows) in shared styles, so pages adapt continuously without squeezing content at intermediate widths.
- Keep the shared header navy with light navigation and locally isolated logo blending, so the original dark-backed logo integrates without altering the source artwork.
- Keep owner-verified organisation details (company, address, contact email, founders, external links) as shared constants in src/lib/content.ts, so footer, contact and legal pages never drift apart.
- The live site and the preview share one database: widen CHECK lists (membership categories, enquiry kinds) instead of replacing them, so the published build keeps accepting submissions until the next publish.
- Keep the brand accent in the --accent, --accent-foreground, --accent-bright (text on navy) and --accent-soft tokens only, so the accent colour can be changed in one place.
- Keep governance bodies, programmes (with status), membership categories and enquiry routes as typed constants in src/lib/content.ts; pages render names and statuses from there so no page states an unconfirmed appointment or status.
- Hide external links (LinkedIn, Charter) while their constant is empty, so no dead or placeholder link is published.
- Articles are plain text split into paragraphs, stored in the articles table and edited only through admin-checked server functions; never render stored HTML.
- Moved pages keep their old address with a permanent redirect (/collaboration, earlier research slugs).
- The brand lockup is the cropped emblem image plus the name as live text from the Wordmark component, so a name change never needs new artwork and the supplied emblem is never redrawn.
- Governance chairs come from the chair field in governanceBodies; an empty chair renders "To be announced", so no page can show an unconfirmed appointment.
