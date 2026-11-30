# Digital Mind – iPhone app

Small web app (PWA) for the vault. Reads and writes directly into `philipp-wirt/digital-mind` via the GitHub API. No server of its own.

## Features
- **Today:** briefing from the daily note (`05 Journal/YYYY-MM-DD.md`, section `## Briefing`), what was done and noted today, todos, open intake questions.
- **Capture:** Done, New (→ `00 Inbox/Inbox.md`), Thought, Photo (→ `00 Inbox/Images/`, shrunk to 1600 px).
- **Reflection:** newest weekly reflection, answers go directly into the `**Answer:**` lines.
- **New briefing (with mail):** starts `.github/workflows/briefing-now.yml`, which triggers the Claude morning briefing routine via its API trigger (secrets `ROUTINE_FIRE_URL`, `ROUTINE_FIRE_TOKEN`). The app waits until the new briefing is in the daily note.
- **Quick update without Claude:** starts `.github/workflows/evening-briefing.yml` (events, deadlines, top 3).
- **Evening briefing:** shown as its own card as soon as it is in the daily note.

Since version 8 the app is in English and also understands the old German vault layout (`01 Projekte`, `06 Reflexion`, `## Heute`, `**Antwort:**`, old workflow names), so it works before and after the vault migration.

## Setting it up on the iPhone
1. **Create a token:** github.com → Settings → Developer settings → Fine-grained tokens → *Generate new token*.
   Repository access: *Only select repositories* → `digital-mind`.
   Permissions: *Contents: Read and write* (for the briefing button additionally *Actions: Read and write*). Expiry e.g. 1 year.
2. Open the app address in **Safari** → Share → **Add to Home Screen**.
3. Open the app → Settings → paste the token → *Save and test*.

The token only lives in the app's storage on the iPhone, never in the vault.

## Hosting
Static files (`index.html`, `sw.js`, `manifest.webmanifest`, icons). GitHub Pages only works for private repos with GitHub Pro,
so the app also lives in its own public repo without vault data (`philipp-wirt/digital-mind-app`).
