# PS Sales Cockpit

Edge / Chrome / Brave Browser-Erweiterung (Manifest V3) als zentrales
Vertriebs-Cockpit. Baut auf der Design-Linie von **PS AI HUB** und
**PS-Datenschutz-Guard** auf und liefert Sales-Anwendern in einem Klick:

- Schnellstart zu allen Sales-Systemen (MSD, PSE 2.0, Visual Planner, CBW, SAC)
- KI-Arbeitsplatz (Microsoft 365 Copilot, Copilot Chat, Data Agent, Researcher,
  Agent A, Agent B)
- Prompt-Bibliothek mit 20 kuratierten Sales-Prompts entlang der
  Wertschoepfungskette
- Sales-Flows (z. B. Go Forward Sales, Lost-Deal-Analyse, Pricing-Freigabe)
- TOP-20-Kunden mit Kurz-Steckbrief und Tiefen-Recherche per Researcher
- Sales-Fokus je Jahr (Budget, Wachstum, Leit-KPIs)
- Governance-Verknuepfungen (KI-Richtlinie in RoXtra, PS AI HUB)

## Installation (lokal)

1. Edge / Chrome / Brave oeffnen und zu `edge://extensions` bzw.
   `chrome://extensions` wechseln.
2. Entwicklermodus aktivieren.
3. **Entpackte Erweiterung laden** und auf den Ordner `sales-cockpit/`
   zeigen.
4. Das PS-Icon erscheint in der Browser-Leiste. Klick oeffnet das Cockpit.

## Konfiguration produktiver Ziel-URLs

Alle Link-Ziele sind zentral in `data/links.js` unter `SALES_LINKS`
gepflegt und koennen per Policy oder zentralem Rollout angepasst werden.
Die Platzhalter-URLs (`pse.tuev-sued.com`, `visualplanner.tuev-sued.com`,
`cbw.tuev-sued.com`, etc.) sind durch die produktiven Tenants zu
ersetzen.

### Daten-Routing

- **Datenanalyse-Prompts** oeffnen den Microsoft **Data Agent**
  (`SALES_LINKS.copilot_data_agent`) anstelle des Copilot Chats.
- **Kunden- und Wettbewerber-Recherche** oeffnen den Microsoft
  **Researcher** (`SALES_LINKS.copilot_researcher`).
- Alle anderen Prompts oeffnen den Microsoft 365 Copilot Chat.
- Beim Oeffnen wird der Prompt automatisch in die Zwischenablage
  kopiert, so dass der Anwender ihn direkt im Ziel-Tool einfuegen kann.

### Sales-Flows

Die Flows loesen `mailto:`-Vorgaenge an
`automation_ps@enterprise.com` mit dem jeweils strukturierten Betreff aus
(z. B. `#Go Forward Sales#`). Weitere Flows koennen in
`data/links.js` unter `SALES_FLOWS` ergaenzt werden.

### TOP-20-Kunden

Die initiale Kurzinfo wird aus `data/customers.js` bedient.
Aus der Detailansicht kann der Anwender den Kunden direkt in
**Microsoft Dynamics 365** oder in der **SharePoint-Kundenakte**
(`https://tuev-sued.sharepoint.com/sites/SalesTop20`) oeffnen. Der
"Deep-Research"-Button startet den Microsoft Researcher mit einem
vorformulierten 360-Grad-Prompt.

### Sales-Fokus

Jahresbudgets, Leitthemen und KPIs sind in `data/focus.js` zentral
gepflegt. Neue Jahre koennen einfach ergaenzt werden.

## Dateien

```
sales-cockpit/
|-- manifest.json           Manifest V3 Konfiguration
|-- popup.html              UI-Geruest mit Tab-Navigation
|-- popup.css               Design-System in PS-AI-HUB-Linie
|-- popup.js                UI-Logik (Tabs, Rendering, Routing)
|-- data/
|   |-- links.js            Tool-Links & Sales-Flows
|   |-- prompts.js          20 kuratierte Sales-Prompts
|   |-- customers.js        TOP-20-Kunden
|   `-- focus.js            Jahresfokus & KPIs
`-- icons/                  PNG-Icons 16/32/48/128 px
```

## Versionierung

- v1.0.0 - Initiale Version (Manifest V3, Edge/Chrome/Brave)

_by PS AI HUB_
