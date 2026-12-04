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

- The Tahun Baru proposal reads its dedicated contact and slide list from its browser-safe data module; why: visible phone numbers, booking links, and slide counts must stay consistent without changing other services' contacts.
- The Nempo Team shared password is a constant in a server-only module, not a project secret; why: the owner wants every remix to open with the same password, and secrets do not carry over to a remix.
- Migrated from github huiop62672/saduli-dance-showcase; schema lives in database/nempo-database.sql applied to Lovable Cloud; why: keep one schema source after migration.
- Raksa Bumi leaf routes and server functions verify the encrypted session, and its server-only password check delegates to the existing Pasar Seni proposal code; why: remixes retain access without a separate password secret or exposing the code to browsers.
- Derive the Raksa session signing key with a domain-separated SHA-256 hash of the runtime-managed LOVABLE_API_KEY inside handlers; why: remixes receive that credential automatically without a user-configured session secret, and it remains separate from the shared password.
- The home download banner opens a confirmation dialog using the existing browser install hook, consumes each browser offer once, and falls back to platform-specific steps; why: support installation and cancellation without inventing an APK download or changing community banners on other pages.
- Search metadata uses the browser-safe SEO naming helpers for client-rendered pages and Raksa pages, with equivalent names in leaf route heads; why: navigation must not restore stale brand metadata after SSR.
- Home search-preview copy and loading-screen identity share a browser-safe copy module; why: the first page and its loading screens must present the same positioning without hydration changing the search snippet.
- Loading-message rotation is shared by active Nempo/Raksa loaders, the splash and page loader through a browser-safe message list and a hydration-safe hook; why: messages vary between visits and while waiting without changing SEO copy or extending loading time.
- The Kala Muda homepage banner uses its existing bundled static poster instead of a video; why: the image survives remix without relying on the previous project's storage and avoids video downloads.
- After remix, restore only bundled defaults from database/site-content-seed.sql with the database tool, never on page load; why: Cloud remixes copy schema but not rows, and accounts, private submissions and secrets must not become public seed content.
- Venue collaboration terms, support and consultation messages live in a browser-safe data module shown on their own page, with only an introduction and link near the top of the unchanged EO page; why: preserve the original EO experience and keep agreement choices consistent across WhatsApp and remix.
