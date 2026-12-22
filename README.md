# Barbell Scoreboard · Moss Terminal

Phone-first 3-day A/B barbell tracker. Static PWA: no server, no account, data stays on the phone.

## Files
| File | Purpose | Edit? |
|---|---|---|
| `program.js` | Exercises, weekly weights, phases, RPE | Yes, this is the one |
| `index.html` | Design and logic | Rarely |
| `sw.js` | Offline support | No |
| `manifest.webmanifest` | Install details | No |
| `icon-192.png`, `icon-512.png` | Home Screen icons | No |

## Launch (phone only)
1. Upload all files to the root of a **public** repo.
2. Settings > Pages > Deploy from branch > `main` / root > Save.
3. Wait 1-2 minutes, open `https://<username>.github.io/<repo>/`.
4. iPhone: Share > Add to Home Screen. Android: menu > Install app.
5. Log workouts **only** from the Home Screen icon.

## Update the programme
1. GitHub > `program.js` > pencil icon > edit > Commit.
2. Wait about 1 minute, then fully close and reopen the app (sometimes twice).
3. Edits made in the app (More > Your exercises) sit on top of `program.js`. Use "Reset to original" on that exercise if a change here does not show.

## Data and backup
- Saved in this phone's browser storage only. The Home Screen app and a browser tab have **separate** data.
- More > Copy backup: paste into Notes every week or two, and before changing phone or clearing browser data.
- Restore: More > paste backup > Restore backup (do this inside the Home Screen app).

## If something breaks
- Blank screen after an edit: a quote, comma or bracket was lost. Undo the last commit in GitHub (History > revert).
- Old version stuck: close the app fully and reopen; check you are online.
