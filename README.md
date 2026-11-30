# Digital Mind – iPhone-App

Kleine Web-App (PWA) für den Vault. Liest und schreibt über die GitHub-API direkt in `philipp-wirt/digital-mind`. Kein eigener Server.

## Funktionen
- **Heute:** Briefing aus der Tagesnotiz (`05 Journal/JJJJ-MM-TT.md`, Abschnitt `## Briefing`), heute Erledigtes und Notiertes, offene Eingang-Rückfragen.
- **Erfassen:** Erledigt, Neu (→ `00 Inbox/Inbox.md`), Gedanke, Foto (→ `00 Inbox/Bilder/`, verkleinert auf 1600 px).
- **Reflexion:** neueste Wochenreflexion, Antworten direkt in die `**Antwort:**`-Zeilen.
- **Aktuellen Stand anfordern:** startet `.github/workflows/abendbriefing.yml` (ohne Claude, schreibt `## Abendbriefing` in die Tagesnotiz). Das kluge Morgenbriefing kommt weiter von Claude um 8:00.
- **Abendbriefing:** wird als eigene Karte angezeigt, sobald es in der Tagesnotiz steht.

## Einrichtung aufs iPhone
1. **Token anlegen:** github.com → Settings → Developer settings → Fine-grained tokens → *Generate new token*.
   Repository access: *Only select repositories* → `digital-mind`.
   Permissions: *Contents: Read and write* (für den Briefing-Knopf zusätzlich *Actions: Read and write*). Ablaufdatum z. B. 1 Jahr.
2. App-Adresse in **Safari** öffnen → Teilen → **Zum Home-Bildschirm**.
3. App öffnen → Einstellungen → Token einfügen → *Speichern und testen*.

Der Token liegt nur im Speicher der App auf dem iPhone, nie im Vault.

## Hosting
Statische Dateien (`index.html`, `sw.js`, `manifest.webmanifest`, Icons). GitHub Pages geht für private Repos nur mit GitHub Pro,
deshalb liegt die App zusätzlich in einem eigenen öffentlichen Repo ohne Vault-Daten.
