# Final Preview Checklist

Use this checklist in a real Cloudflare preview environment.

## Core Behavior

1. Guest lyric preview does not write to D1
   - Pass when refresh removes the previewed lyric and no new entry appears in owner/member archive.
2. Guest demo preview does not write to D1
   - Pass when refresh removes the previewed demo and no saved demo appears in archive.
3. Member can save only one formal entry per day
   - Pass when the second save attempt returns the “already done” flow and no second row is created.
4. Member sees only their own afterglow
   - Pass when logging in as different members shows different personal libraries.
5. Guest sees only public archive content
   - Pass when hidden entries never appear in guest mode.

## Owner Operations

6. Owner delete re-fetches archive truth
   - Pass when the deleted card disappears only after the mutation completes and archive settles.
7. Owner visibility toggle changes guest view correctly
   - Pass when a newly public record appears for guest and a hidden record disappears for guest after refresh.
8. Owner gift-card edit re-fetches sweetener
   - Pass when the saved gift content is shown after the refetch settles.
9. Owner passcode create / pause works
   - Pass when a newly created member code unlocks correctly, and a paused code stops unlocking.

## Sweetener / Midnight / Playback

10. Sweetener three states are correct
    - Pass when locked / still wrapped / opened all match the user’s `totalEntries` and server `status`.
11. Midnight activates at local `22:00–05:00`
    - Pass when the same routes shift into midnight styling during that local window.
12. Demo play / stop behaves correctly
    - Pass when playback starts on click, stops on stop, and clears itself after the demo duration.
13. Camera cleanup works
    - Pass when leaving camera mode or page closes the video stream and stops background capture.

## Build / Deploy

14. Production build succeeds
    - Pass when `npm run build` completes without errors.
15. Pages preview path is ready for handoff
    - Pass when Cloudflare only needs repository connection, D1 binding, migrations, and secrets/provisioned passcodes.
