# Preview Acceptance Checklist

This phase uses build verification plus code-path inspection to confirm release boundaries without introducing a heavy test framework.

## Verified In Code

1. `guest` lyric preview does not write to D1
   - front end stays in preview mode
   - server still rejects formal save without a valid session
2. `guest` demo preview does not write to D1
   - preview feedback remains local-only
3. member cannot save both `lyric` and `demo` on the same day
   - database uniqueness on `UNIQUE(user_id, entry_date)` remains the final guard
4. member archive remains scoped to `user_id`
5. guest archive remains scoped to `is_public = 1` or fallback showcase
6. owner delete and visibility actions both re-fetch archive after mutation
7. owner gift-card edits re-fetch sweetener after mutation
8. sweetener server `viewState` still drives the UI state
9. session restore failure now falls back to a gentle signed-out state
10. front end now sends local `entry_date`, while the server still resolves the final saved day in `Asia/Shanghai`

## Build Verification

Latest verification command:

```bash
npm run build
```

The current production build passes.

## Remaining Manual Preview Checks

Before a public preview, still confirm these in a D1-backed preview deployment:

1. owner toggles one public record on, then `guest` can see it
2. owner toggles it off, then `guest` no longer sees it
3. a shared preview account can unlock with a newly created member passcode
4. sweetener cards with `image`, `link`, and `playlist` content all render as expected
5. session expiry feels calm instead of abrupt in the browser
