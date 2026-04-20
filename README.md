# PS Sales Cockpit &mdash; Edge / Chrome / Brave Extension

Enterprise-Sales-Hub als Browser-Erweiterung. Nach dem Vorbild des **PS AI HUB**
buendelt das Cockpit alle vertrieblich relevanten Plattformen, die wichtigsten
KI-Werkzeuge sowie eine kuratierte Promptbibliothek &mdash; entlang der gesamten
Sales-Wertschoepfungskette.

## Inhalte

| Tab | Inhalt |
|---|---|
| **Dashboard** | Schnellstart-Kacheln fuer **MSD**, **PSE 2.0**, **Visual Planner**, **CBW**, **SAC**, **PS AI HUB**; Reporting (Pipeline, Forecast, Win/Loss, Markt-Radar); Status-Karte; Wissens- &amp; Richtlinien-Links (AI HUB, RoXtra, Newsletter, Feedback). |
| **Sales KI** | KI-Werkzeuge (M365 Copilot, Copilot Web, **Researcher Agent**, **Analyst Agent**, Sales Agent A &amp; B, KI-Richtlinie, AI HUB) + Promptbibliothek mit 20 Sales-Prompts. |
| **Sales Flows** | Mail-getriebene Automationen (`#Go Forward Sales#`, Strategic Deal Review, Account Plan Refresh, Lost Deal Debrief, Renewal Watch). |
| **TOP 20 Kunden** | Suchbare Liste der TOP-20 Accounts; pro Kunde Kurzprofil + Sprung in MSD / SharePoint Account-Plan / Researcher-Briefing. |
| **Sales Fokus** | Jahres-Buttons (2025-2028) mit Fokus, Budget und Stossrichtungen. |
| **Einstellungen** | Standard-KI-Tool, Automation-Inbox, RoXtra-URL. |

## Promptbibliothek &mdash; intelligente Tool-Auswahl

Jeder Prompt ist mit einem **Ziel-Tool** verknuepft:

* **Microsoft 365 Copilot** &mdash; Standard fuer Text- / Mail- / Gespraechsaufgaben
* **Microsoft Researcher Agent** &mdash; Kunden-, Wettbewerber- &amp; Marktrecherche
* **Microsoft Analyst Agent** &mdash; Pipeline-, Forecast-, Win/Loss-, Cross-Sell-Datenanalyse

Klick auf **"Im Tool oeffnen"** kopiert den Prompt in die Zwischenablage und
oeffnet das richtige Tool in einem neuen Tab.

## Sales Flows

Die Flows oeffnen eine vorbereitete E-Mail an die Process-Automation-Inbox
(Standard `automation_ps@enterprise.com`). Beispiel `Go Forward Sales`:

```
mailto:automation_ps@enterprise.com?subject=%23Go%20Forward%20Sales%23
```

Die Inbox-Adresse ist im Tab *Einstellungen* anpassbar.

## Installation (Entwicklermodus)

1. Repository clonen oder als ZIP herunterladen.
2. Edge oeffnen &rarr; `edge://extensions` (bzw. `chrome://extensions`).
3. **Entwicklermodus** aktivieren.
4. **Entpackte Erweiterung laden** &rarr; Ordner mit `manifest.json` auswaehlen.
5. Cockpit-Symbol in der Symbolleiste anheften.

## Konfiguration

Im Tab *Einstellungen* lassen sich anpassen:

* Standard-KI-Tool fuer Prompts
* Automation-Inbox fuer Sales Flows
* RoXtra-URL fuer die KI-Richtlinie

Die Werte werden in `chrome.storage.local` persistiert.

## SharePoint &amp; AI HUB

Alle internen Verweise zeigen auf:

```
https://tuev-sued.sharepoint.com/sites/AIHUB
```

## Datei- / Ordnerstruktur

```
.
|-- manifest.json        Manifest V3
|-- background.js        Service Worker (Platzhalter)
|-- popup.html           UI-Geruest mit Tabs
|-- popup.css            Branding nach PS AI HUB
|-- popup.js             Tab-Logik, Rendering, Settings
|-- data.js              Plattformen, Prompts, Kunden, Fokus
|-- icons/               16/32/48/128 px PNG
`-- README.md
```

## Anpassung

* **TOP 20 Kunden** &mdash; in `data.js` &rarr; `TOP_CUSTOMERS` mit den realen
  Account-Daten aus MSD ueberschreiben.
* **Sales Fokus** &mdash; `SALES_FOCUS` pro Geschaeftsjahr pflegen.
* **Promptbibliothek** &mdash; weitere Prompts in `PROMPT_LIBRARY` ergaenzen
  (Kategorien in `PROMPT_CATEGORIES` synchron halten).

## Version

`v1.0.0` &middot; Manifest V3 &middot; by **Daniel Plum**, PS AI HUB
