// Sales-Fokus Jahresplanung.
// Werte sind Richtwerte und koennen jaehrlich zentral gepflegt werden.

const SALES_FOCUS = [
  {
    year: "2024",
    budget: "EUR 142 Mio.",
    growth: "+6 % YoY",
    theme: "Portfolio-Konsolidierung &amp; operative Exzellenz",
    focusAreas: [
      "Konsolidierung Kernportfolio &mdash; Fokus Marge &amp; Retention",
      "Ausbau Digital-Services (remote Audits, Data-Driven-Compliance)",
      "Key-Account-Programm fuer TOP-20-Kunden skalieren",
      "Automatisierung Forecast-Prozess &mdash; Einfuehrung MSD-Forecast-Modul"
    ],
    kpis: [
      "Pipeline Coverage &ge; 3,0x",
      "Forecast-Accuracy &ge; 85 %",
      "Top-20-Retention 100 %"
    ]
  },
  {
    year: "2025",
    budget: "EUR 158 Mio.",
    growth: "+11 % YoY",
    theme: "Skalierung &amp; KI-gestuetzte Sales Productivity",
    focusAreas: [
      "Flaechendeckender Rollout Microsoft 365 Copilot im Vertrieb",
      "Launch PS AI HUB &mdash; zentraler KI-Arbeitsplatz &amp; Prompt-Bibliothek",
      "Ausbau Solutions-Selling mit Agent A (Sales Playbook) &amp; Agent B (Account Insights)",
      "Whitespace-Offensive Branche Energy &amp; Medical Technology",
      "Neukunden-Akquise Mittelstand mit dediziertem BDR-Team"
    ],
    kpis: [
      "Umsatzwachstum &ge; 10 %",
      "50 % aller Sales-Reps wenden Copilot &gt;3x/Woche an",
      "Whitespace-Quote +25 % vs. 2024",
      "Forecast-Accuracy &ge; 90 %"
    ]
  },
  {
    year: "2026",
    budget: "EUR 176 Mio.",
    growth: "+11 % YoY",
    theme: "Agent-gestuetzter Vertrieb &amp; Predictive Pipeline",
    focusAreas: [
      "Agentisches Selling &mdash; autonome Vorbereitung, Research, Follow-Up",
      "Predictive-Forecasting auf Basis MSD + SAC + Copilot Analytics",
      "Internationalisierung &mdash; Ausbau Region EU / UK",
      "Value-Based-Selling: Business-Cases als Standard-Deliverable",
      "ESG-/Nachhaltigkeits-Services als Umsatztreiber"
    ],
    kpis: [
      "Umsatzwachstum &ge; 11 %",
      "Agent-Coverage: 80 % aller Opportunities",
      "ESG-Service-Anteil am Umsatz &ge; 15 %",
      "Net Revenue Retention &ge; 115 %"
    ]
  }
];

const SALES_FOCUS_DEFAULT_YEAR = "2025";
