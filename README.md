# bunnybunny.love

`bunnybunny.love` is a private inspiration gift site for musical sparks. Users keep one formal entry per day in `whisper`, revisit it in `afterglow`, and unlock `sweetener` over time while `midnight` shifts the whole site into its night replay mood.

## V1 Preview Status

The current codebase is in a release-prep shape for a V1 preview.

### Real End-To-End Features

- real auth unlock through Cloudflare Pages Functions
- real server sessions with `HttpOnly`, `Secure`, `SameSite=Lax` cookies
- real `lyric drop` persistence
- real `demo bubble` persistence with `demo_params_json.version = 1`
- real daily uniqueness enforced by both server and D1
- real `linked_lyric_id` support for demo entries
- real `afterglow` reads for `guest`, `member`, and `owner`
- real public archive curation through `entries.is_public`
- real `sweetener` progress from server `totalEntries`
- real sweetener `viewState` from the server
- minimal owner operations:
  - update gift-card title, text, type, link, and publish state
  - toggle archive visibility
  - delete archive entries
  - create member passcodes
  - pause or wake member passcodes

## Sweetener V1

Sweetener now supports the full V1 unlock ladder:

- `3`
- `10`
- `30`
- `100`
- `200`
- `300`
- `365`

Supported V1 content types:

- `text`
- `image`
- `link`
- `playlist`

`playlist` is treated as a lightweight outbound link surface in V1, which keeps the implementation simple and deployment-safe.

UI language rule:

- internal state may still be `wrapped`
- user-facing copy always renders `still wrapped`

## Time And Save Rules

The save flow now follows a clearer front-end / back-end split:

- UI time uses local device time
- front end sends a local `entry_date` payload when saving lyric or demo
- back end converts and judges the final saved day using `Asia/Shanghai`
- D1 still enforces `UNIQUE(user_id, entry_date)`

This means:

- the interface can feel local
- the server still remains the final judge of “today”

## Truth Source Strategy

After mutations, the UI re-fetches server truth:

- lyric save -> `state` + `archive`
- demo save -> `state` + `archive`
- owner gift-card update -> `sweetener`
- owner archive delete / visibility change -> `archive`

This keeps local UI state from drifting away from D1 state.

## Preview-Safe Placeholder Audit

See:

- [preview-content-audit.md](/Users/bot/Documents/Playground/docs/preview-content-audit.md)
- [preview-risk-checklist.md](/Users/bot/Documents/Playground/docs/preview-risk-checklist.md)
- [final-preview-checklist.md](/Users/bot/Documents/Playground/docs/final-preview-checklist.md)
- [cloudflare-deploy.md](/Users/bot/Documents/Playground/docs/cloudflare-deploy.md)

Important distinction:

- some soft copy placeholders are preview-safe
- some content must be replaced before a wider public preview

### Must Replace Before Wider Public Preview

- any final owner-curated `gift_cards.content_url` for `link` or `playlist`
- any final gift texts that should be personal rather than starter copy
- local/dev invite-code seed strategy from [local_invite_codes.sql](/Users/bot/Documents/Playground/db/seeds/local_invite_codes.sql)

## Still Simplified

These parts are intentionally still light:

- Camera mode remains an enhancement path
- linked lyric is still a light association, not a deep detail system
- owner tools are inline and minimal, not a dashboard
- public archive still falls back to a gentle seed showcase when there are no real public records

## Cloudflare Pages / Functions / D1

The project is structured for:

- Cloudflare Pages
- Pages Functions
- D1

### Build Settings

- build command: `npm run build`
- build output directory: `dist`

### Pages Functions

Functions live under:

- `functions/api/**`

Dynamic route folders such as:

- `functions/api/admin/gift-cards/[id].ts`
- `functions/api/admin/invite-codes/[id].ts`

remain compatible with Cloudflare Pages Functions routing.

### D1

`wrangler.toml` currently expects:

- binding: `DB`
- database name: `bunnybunny-love-db`
- database id: `73d8625e-9208-44fe-ae73-4d5b340d123b`

### Migration Order

Apply D1 migrations in order:

1. [0001_initial.sql](/Users/bot/Documents/Playground/migrations/0001_initial.sql)
2. [0002_linked_lyric_id.sql](/Users/bot/Documents/Playground/migrations/0002_linked_lyric_id.sql)
3. [0003_public_entries.sql](/Users/bot/Documents/Playground/migrations/0003_public_entries.sql)
4. [0004_sweetener_v1.sql](/Users/bot/Documents/Playground/migrations/0004_sweetener_v1.sql)

Recommended flow:

- local preview: apply migrations to local D1 first
- shared preview / production: apply the same ordered files to the bound Cloudflare D1 database
- local-only invite codes: apply [local_invite_codes.sql](/Users/bot/Documents/Playground/db/seeds/local_invite_codes.sql) only to local/dev databases

### Secrets And Sensitive Values

Do not hardcode secrets in the repo.

Current code relies directly on:

- D1 binding `DB`

Recommended secret / config names for production hardening:

- `BUNNY_SESSION_SECRET`
- `BUNNY_INVITE_CODE_PEPPER`
- `BUNNY_OWNER_CODE_SEED`

These are not required by the current preview codepath, but they are the right direction if passcode provisioning and session signing are hardened further.

## Minimal Cloudflare Deploy Steps

1. Create a Cloudflare D1 database.
2. Replace the placeholder D1 database id in [wrangler.toml](/Users/bot/Documents/Playground/wrangler.toml).
3. Apply migrations to the target D1 database in order.
4. Provision one real owner passcode in D1.
5. Connect the repository to Cloudflare Pages.
6. Set the Pages build command to `npm run build`.
7. Set the Pages output directory to `dist`.
8. Ensure the Pages project has the D1 binding `DB`.
9. Add any future secrets in Cloudflare project settings rather than the repo.

## Local Development

```bash
npm install
npm run dev
```

Build verification:

```bash
npm run build
```

## Current Gap To A Strong Public Preview

The code is close, but these are still the highest-signal remaining items:

- replace starter gift content with final owner-curated content
- decide whether bootstrap invite codes stay only for local/dev
- run final manual browser QA on a real Cloudflare preview environment
- verify public archive curation against real owner-managed records

## Supporting Docs

- [preview-content-audit.md](/Users/bot/Documents/Playground/docs/preview-content-audit.md)
- [preview-risk-checklist.md](/Users/bot/Documents/Playground/docs/preview-risk-checklist.md)
- [final-preview-checklist.md](/Users/bot/Documents/Playground/docs/final-preview-checklist.md)
- [cloudflare-deploy.md](/Users/bot/Documents/Playground/docs/cloudflare-deploy.md)
