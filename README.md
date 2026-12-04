# Digital Mind – iPhone app

Small web app (PWA) for the vault. Reads and writes directly into `philipp-wirt/digital-mind` via the GitHub API. No server of its own.

## Look (version 11, "Aurora")
Dark glass cards on a slowly drifting aurora background whose colours follow the time of day (morning warm, afternoon cyan, evening violet), with a greeting to match. Floating dock with a sliding pill, the reload orb, a rotating gradient rim around the top 3, ticks that spark (with a haptic tap on iOS 18+), toasts that drop from the top like a little island, numbers that count up and bars that grow in. All motion is off with Reduce Motion. The look lives in the `<style>` block and the small "Look and feel" script at the end of `index.html`; it holds no data logic.

## Features
- **Today:** briefing from the daily note (`05 Journal/YYYY-MM-DD.md`, section `## Briefing`), what was done and noted today, todos, open intake questions.
- **Top 3:** the briefing's numbered top 3 as a card with tick boxes (writes `- ✅ ⭐ … (HH:MM)` under `## Today`). When all three are done the card turns into "Day won" with the streak, and the other todos become "Bonus".
- **Progress:** streak of won days, this week vs last week, 7-day strip, goal areas from [[Goals 2027]], done log and the last 12 weeks, including workouts. Reads `.obsidian/digitalmind-progress.json` (written by `.github/workflows/progress.yml`) and adds today's ticks and workouts live. "Update the log now" starts that workflow.
- **Sport:** today's session from the training plan note (with the exercises), the phase, sport events from the calendar, this week vs plan (runs, long run, easy/hard sessions, strength), recent sessions with heart rate and zone bars, the week plan, and "Add workout".
- **Workout:** sport, km, minutes, Ø/max heart rate, start time (→ `- 🏃 Run 10.2 km, 52 min, Ø 142 bpm, start 18:05 (HH:MM)` under `## Today`). Imports of the same workout are not counted twice.
- **Capture:** Done, New, Workout (→ `00 Inbox/Inbox.md`), Thought, Photo (→ `00 Inbox/Images/`, shrunk to 1600 px).
- **Quiz:** flashcards from the vault's `… Flashcards.md` notes (practice with Leitner boxes, exam simulation). Results go to `.obsidian/digitalmind-quiz.json` after each quiz (per card and per deck/topic) and are restored from there on a new device; `dm.py context morning` turns them into an `## Exam prep` part.
- **Reflection:** newest weekly reflection, answers go directly into the `**Answer:**` lines.
- **New briefing (with mail):** starts `.github/workflows/briefing-now.yml`, which triggers the Claude morning briefing routine via its API trigger (secrets `ROUTINE_FIRE_URL`, `ROUTINE_FIRE_TOKEN`). The app waits until the new briefing is in the daily note.
- **Quick update without Claude:** starts `.github/workflows/evening-briefing.yml` (events, deadlines, top 3).
- **Evening briefing:** shown as its own card as soon as it is in the daily note.

Since version 8 the app is in English and also understands the old German vault layout (`01 Projekte`, `06 Reflexion`, `## Heute`, `**Antwort:**`, old workflow names), so it works before and after the vault migration.

## Setting it up on the iPhone
1. **Create a token:** github.com → Settings → Developer settings → Fine-grained tokens → *Generate new token*.
   Repository access: *Only select repositories* → `digital-mind`.
   Permissions: *Contents: Read and write* (for the briefing and sync buttons additionally *Actions: Read and write*). Expiry e.g. 1 year.
2. Open the app address in **Safari** → Share → **Add to Home Screen**.
3. Open the app → Settings → paste the token → *Save and test*.

The token only lives in the app's storage on the iPhone, never in the vault.

## Hosting
Static files (`index.html`, `sw.js`, `manifest.webmanifest`, icons). GitHub Pages only works for private repos with GitHub Pro,
so the app also lives in its own public repo without vault data (`philipp-wirt/digital-mind-app`).
