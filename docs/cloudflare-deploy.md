# Cloudflare Deploy Guide

This project is prepared for:

- Cloudflare Pages
- Pages Functions
- D1

## 1. Repository Layout Expectations

Cloudflare Pages depends on these paths staying stable:

- [functions/](/Users/bot/Documents/Playground/functions)
- [migrations/](/Users/bot/Documents/Playground/migrations)
- [dist](/Users/bot/Documents/Playground/dist) as the build output

Do not move `functions/` out of the project root. Pages Functions routing is file-based and relies on this layout.

## 2. Build Settings In Cloudflare Pages

Use these values in the Pages project:

- Framework preset: `None` or `Vite`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: repository root

## 3. D1 Binding

The app expects a D1 binding named:

- `DB`

`wrangler.toml` should keep:

- `binding = "DB"`

Before deployment, replace the placeholder database id in [wrangler.toml](/Users/bot/Documents/Playground/wrangler.toml).

## 4. Migration Order

Apply migrations in this order:

1. [0001_initial.sql](/Users/bot/Documents/Playground/migrations/0001_initial.sql)
2. [0002_linked_lyric_id.sql](/Users/bot/Documents/Playground/migrations/0002_linked_lyric_id.sql)
3. [0003_public_entries.sql](/Users/bot/Documents/Playground/migrations/0003_public_entries.sql)
4. [0004_sweetener_v1.sql](/Users/bot/Documents/Playground/migrations/0004_sweetener_v1.sql)

Local/dev-only invite code seeds are now separate and must not be applied to preview or production:

- [local_invite_codes.sql](/Users/bot/Documents/Playground/db/seeds/local_invite_codes.sql)

## 5. First Owner Code Provisioning

Preview and production should not rely on local seed invite codes.

Recommended flow:

1. Choose a raw owner passcode outside the repository.
2. Generate its SHA-256 hash locally:

```bash
npm run hash:passcode -- "your-owner-passcode"
```

3. Insert one owner user row and one owner invite-code row into D1 using the generated hash.
4. Keep the raw owner passcode in a secure operator channel, not in the repo.

## 6. Suggested Secret / Environment Variable Names

Current runtime requires only the D1 binding, but for hardened preview / production these are the recommended names:

- `BUNNY_SESSION_SECRET`
- `BUNNY_INVITE_CODE_PEPPER`
- `BUNNY_OWNER_CODE_SEED`

Preview and production can both use the same names, but the values should differ where appropriate.

## 7. Preview vs Production

### Preview

Use preview to validate:

- real auth/session
- public archive curation
- sweetener states
- owner operations
- midnight behavior

Preview can keep starter gift copy as long as anything marked “replace before public preview” is not treated as final content.

### Production

Production should additionally replace:

- starter gift text
- starter link / playlist URLs
- local-only image stand-ins if you want final bespoke assets

Production should also avoid any dependency on local invite-code seeds.

## 8. Custom Domain Notes

Before attaching `bunnybunny.love` to Pages, verify:

- Pages project is serving the correct preview build
- D1 binding `DB` is attached in the target environment
- owner login and one member login both work
- guest only sees public archive content
- secure cookies behave correctly on the final domain

## 9. What Must Be Done Manually In Cloudflare

You still need to do these steps by hand:

1. create the D1 database
2. paste the real D1 database id into `wrangler.toml`
3. apply migrations to that database
4. create the Pages project
5. connect the Git repository
6. attach D1 binding `DB`
7. configure any future secrets in Cloudflare settings
8. provision at least one real owner passcode directly in D1
