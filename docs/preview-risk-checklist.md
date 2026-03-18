# Preview Risk Checklist

## Already Isolated From Real Preview

- local invite-code seeds were moved out of the main migration chain
- Sweetener runtime reads from D1, not [sweetenerSeedData.ts](/Users/bot/Documents/Playground/src/content/sweetenerSeedData.ts)
- guest public archive prefers real `is_public = 1` records
- owner archive and sweetener actions still re-fetch server truth

## Risks That Would Block A Real Preview If Left Unhandled

- no real D1 database id configured in [wrangler.toml](/Users/bot/Documents/Playground/wrangler.toml)
- no real owner passcode provisioned in D1
- link / playlist gift cards left with starter URLs or empty values
- Pages project missing the `DB` binding

## Risks That Do Not Block A Private Preview

- soft homepage / whisper copy still being starter copy
- local SVG gift art still being preview-safe stand-ins
- seed showcase still existing as a fallback when there are no public records

## Must Not Regress

- `wrapped` must stay internal-only
- `still wrapped` must remain the only UI phrase
- local invite-code seeds must not be applied to preview or production
- `sweetenerSeedData.ts` must not return to the runtime main path
