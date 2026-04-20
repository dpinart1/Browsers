# PS Sales Cockpit — Edge Browser Extension

Zentrales Vertriebs-Cockpit für das Sales-Team. Schneller Zugriff auf die relevanten Systeme (MSD, PSE 2.0, Visual Planner, CBW, SAC …), eine kuratierte KI-Prompt-Library entlang der Vertriebs-Wertschöpfungskette, Sales-Flows als Automatisierungs-Shortcuts, Top-20-Kundenliste mit Grobinfo-Abruf aus MSD / SharePoint sowie dem strategischen Jahresfokus inkl. Budget.

Die Erweiterung ist im Stil des **PS AI HUB** / **PS-Datenschutz-Guard** gestaltet — Manifest V3, Edge / Chrome / Brave kompatibel.

---

## Features im Überblick

### Dashboard
- **Schnellstart – Vertriebssysteme**: MSD, PSE 2.0, Visual Planner, CBW, SAC, CMM
- **KPI & Reporting**: Sales KPI Dashboard, Forecast & Pipeline, Win/Loss Review, Sales Playbook
- **Ihr Vertriebs-Arbeitsplatz**: Status-Cards für KI-Richtlinie (RoXtra), PS AI HUB, Datenschutz Guard
- **Wissen & Richtlinien**: AI HUB, RoXtra, Sales Playbook, Feedback

### Sales KI
- **KI-Arbeitsplatz**: Copilot Chat, Microsoft Data Agent, Microsoft Researcher, Agent A (Sales Insights), Agent B (Angebots-Assistent), PS AI HUB
- **Prompt-Library – 20 kuratierte Prompts** entlang der Wertschöpfungskette:
  - Lead & Research (3)
  - Gesprächsvorbereitung (3)
  - Angebot & Value (3)
  - Verhandlung (3)
  - Kommunikation (3)
  - **Daten-Analyse (3) → Prompts werden an den Microsoft Data Agent geroutet**
  - **Kunden-/Wettbewerber-Research (2) → Prompts werden an den Microsoft Researcher geroutet**
- Volltextsuche + Kategorie-Filter
- Ein-Klick: Prompt kopieren und in Ziel-Tool öffnen (Copilot Chat / Data Agent / Researcher)

### Sales Flows
Automatisierte Prozesse über strukturierte E-Mails an `automation_ps@enterprise.com`. Der Betreff steuert den Flow-Typ.

- **#Go Forward Sales#** — Go Forward Sales
- **#Deal Review#** — Deal Review anfordern
- **#Pricing Approval#** — Pricing-Freigabe
- **#Account Onboarding#** — Account Onboarding
- **#NDA Request#** — Vertraulichkeitsvereinbarung
- **#NPS Survey#** — Kunden-Feedback (NPS)

### Top-20 Kunden
- Strategische Top-20-Kundenliste mit Suche
- Detailansicht pro Kunde: Segment, ARR, YoY-Wachstum, Account Owner
- **Grobinfo-Abruf**: direkter Sprung nach **Microsoft Dynamics 365** oder zum **AI-HUB SharePoint**
- **Researcher-Tiefenanalyse**: Ein-Klick-Befüllung des Research-Prompts mit dem gewählten Kunden und Öffnen des Microsoft Researchers

### Sales Fokus
Jahres-Buttons mit strategischem Fokus, Prioritäten, Budget und Leitplanken-KPIs für **2024 · 2025 · 2026**.

---

## Installation (Edge / Chrome / Brave)

1. `edge://extensions` (bzw. `chrome://extensions`) öffnen.
2. **Entwicklermodus** aktivieren (oben rechts).
3. **Entpackte Erweiterung laden** auswählen.
4. Das Projektverzeichnis `Browsers/` auswählen.
5. Das Sales-Cockpit-Icon erscheint in der Toolbar.

Die Erweiterung benötigt lediglich die Berechtigungen `storage` und `tabs` — kein Zugriff auf Seiteninhalte, keine Telemetrie, kein externer Server.

---

## Projektstruktur

```
Browsers/
├── manifest.json          Manifest V3
├── background.js          Service Worker (Onboarding-Redirect)
├── popup.html             Haupt-Popup (Tabs)
├── popup.css              Styling
├── popup.js               Logik (Navigation, Render, Aktionen)
├── data/
│   ├── prompts.js         20 kuratierte Sales-Prompts
│   ├── customers.js       Top-20-Kundenliste
│   ├── systems.js         Vertriebssysteme & KI-Tools
│   ├── flows.js           Sales-Flows (Mail-basierte Automationen)
│   └── focus.js           Jahres-Fokus 2024/2025/2026
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   ├── icon128.png
│   └── generate_icons.py  Skript zur Regenerierung
└── README.md
```

---

## Prompt-Routing

| Kategorie                              | Ziel-Tool                 |
| -------------------------------------- | ------------------------- |
| Lead & Research                        | Microsoft Copilot Chat    |
| Gesprächsvorbereitung                  | Microsoft Copilot Chat    |
| Angebot & Value                        | Microsoft Copilot Chat    |
| Verhandlung                            | Microsoft Copilot Chat    |
| Kommunikation                          | Microsoft Copilot Chat    |
| **Daten-Analyse**                      | **Microsoft Data Agent**  |
| **Kunden-/Wettbewerber-Research**      | **Microsoft Researcher**  |

---

## Governance

- KI-Richtlinie: [RoXtra](https://roxtra.tuev-sued.com/Roxtra/index.aspx)
- Enterprise AI Hub: [PS AI HUB (SharePoint)](https://tuev-sued.sharepoint.com/sites/AIHUB)
- Vor jeder Eingabe personenbezogener oder unternehmenssensibler Daten: **PS-Datenschutz-Guard** aktiv halten.

---

**by PS AI HUB**
