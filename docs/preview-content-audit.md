# Preview Content Audit

## Preview-Safe Placeholder Content

These can remain in a private or limited preview without breaking product meaning:

- [src/content/siteCopy.ts](/Users/bot/Documents/Playground/src/content/siteCopy.ts)
  - soft homepage prompt language
- [src/content/whisperCopy.ts](/Users/bot/Documents/Playground/src/content/whisperCopy.ts)
  - helper text, locked-state phrasing, mode labels
- [src/content/afterglowCopy.ts](/Users/bot/Documents/Playground/src/content/afterglowCopy.ts)
  - empty-state copy and guest shelf framing
- [src/content/sweetenerSeedData.ts](/Users/bot/Documents/Playground/src/content/sweetenerSeedData.ts)
  - audit-only seed mirror for preview review

## Must Replace Before Wider Public Preview

These locations should be reviewed and swapped to final owner-curated content before a broader preview:

- D1 `gift_cards.content_text`
  - the 200 / 300 / 365 gifts are still soft starter content
- D1 `gift_cards.content_url`
  - any `link` or `playlist` card should point to real owner-approved destinations
- seeded invite codes from [migrations/0001_initial.sql](/Users/bot/Documents/Playground/migrations/0001_initial.sql)
  - keep only for local/dev bootstrapping; replace through secure provisioning for shared preview
- [public/sweetener/bloom-sticker.svg](/Users/bot/Documents/Playground/public/sweetener/bloom-sticker.svg)
- [public/sweetener/night-postcard.svg](/Users/bot/Documents/Playground/public/sweetener/night-postcard.svg)
  - safe for preview, but still replace if the final gift set needs bespoke assets

## Runtime Source Of Truth

Preview content should come from:

- `gift_cards` in D1 for real Sweetener display
- `entries.is_public = 1` for guest public archive
- real `invite_codes` rows in D1 for preview / production unlocks

The `src/content/*` files should remain language and fallback sources, not long-term truth for personalized content.

Local invite-code bootstrap data now lives only in:

- [local_invite_codes.sql](/Users/bot/Documents/Playground/db/seeds/local_invite_codes.sql)

It is for local/dev only and should not be applied to preview or production.
