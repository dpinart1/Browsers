/* global window */
// Static dataset for the PS Sales Cockpit popup.
// Centralised so platform links, prompts, customers and the focus plan
// can be maintained without touching the UI code.

const SHAREPOINT_AI_HUB = "https://tuev-sued.sharepoint.com/sites/AIHUB";
const ROXTRA_DEFAULT_URL = "https://roxtra.tuev-sued.com/Roxtra/index.aspx";
const AUTOMATION_INBOX_DEFAULT = "automation_ps@enterprise.com";
const COPILOT_M365 = "https://m365.cloud.microsoft/chat";
const COPILOT_WEB = "https://copilot.microsoft.com/";
const RESEARCHER_AGENT = "https://m365.cloud.microsoft/chat/?agentId=researcher";
const ANALYST_AGENT = "https://m365.cloud.microsoft/chat/?agentId=analyst";

// ----- Sales-Plattformen (Schnellstart-Kacheln) -----
const PLATFORMS = [
  {
    id: "msd",
    letter: "M",
    name: "MSD &mdash; Microsoft Dynamics 365 Sales",
    status: "FREIGEGEBEN",
    statusType: "internal",
    url: "https://dynamics.microsoft.com/de-de/sales/overview/"
  },
  {
    id: "pse2",
    letter: "P",
    name: "PSE 2.0 &mdash; Project Service Excellence",
    status: "FREIGEGEBEN",
    statusType: "internal",
    url: SHAREPOINT_AI_HUB
  },
  {
    id: "vp",
    letter: "V",
    name: "Visual Planner",
    status: "FREIGEGEBEN",
    statusType: "internal",
    url: SHAREPOINT_AI_HUB
  },
  {
    id: "cbw",
    letter: "C",
    name: "CBW &mdash; Customer Business Workspace",
    status: "FREIGEGEBEN",
    statusType: "internal",
    url: SHAREPOINT_AI_HUB
  },
  {
    id: "sac",
    letter: "S",
    name: "SAC &mdash; SAP Analytics Cloud",
    status: "FREIGEGEBEN",
    statusType: "internal",
    url: "https://www.sapanalytics.cloud/"
  },
  {
    id: "hub",
    letter: "H",
    name: "PS AI HUB",
    status: "FREIGEGEBEN",
    statusType: "internal",
    url: SHAREPOINT_AI_HUB
  }
];

// ----- Reporting & Analytics -----
const REPORTING = [
  {
    id: "pipeline",
    letter: "PL",
    name: "Pipeline-Cockpit (SAC)",
    status: "REPORTING",
    statusType: "neutral",
    url: "https://www.sapanalytics.cloud/"
  },
  {
    id: "forecast",
    letter: "FC",
    name: "Forecast &amp; Win-Rate",
    status: "REPORTING",
    statusType: "neutral",
    url: "https://www.sapanalytics.cloud/"
  },
  {
    id: "win-loss",
    letter: "WL",
    name: "Win/Loss-Analyse",
    status: "REPORTING",
    statusType: "neutral",
    url: SHAREPOINT_AI_HUB
  },
  {
    id: "market",
    letter: "MI",
    name: "Markt- &amp; Wettbewerbsradar",
    status: "REPORTING",
    statusType: "neutral",
    url: SHAREPOINT_AI_HUB
  }
];

// ----- KI-Werkzeuge (Sales-KI Tab Header) -----
const KI_TOOLS = [
  {
    id: "copilot-m365",
    letter: "M",
    name: "Microsoft 365 Copilot",
    status: "FREIGEGEBEN",
    statusType: "internal",
    url: COPILOT_M365
  },
  {
    id: "copilot-web",
    letter: "C",
    name: "Microsoft Copilot (Web)",
    status: "FREIGEGEBEN",
    statusType: "internal",
    url: COPILOT_WEB
  },
  {
    id: "researcher",
    letter: "R",
    name: "Researcher Agent",
    status: "MICROSOFT AGENT",
    statusType: "internal",
    url: RESEARCHER_AGENT
  },
  {
    id: "analyst",
    letter: "A",
    name: "Analyst Agent",
    status: "MICROSOFT AGENT",
    statusType: "internal",
    url: ANALYST_AGENT
  },
  {
    id: "agent-a",
    letter: "AA",
    name: "Sales Agent A &mdash; Lead-Qualifizierung",
    status: "INTERN",
    statusType: "internal",
    url: SHAREPOINT_AI_HUB
  },
  {
    id: "agent-b",
    letter: "AB",
    name: "Sales Agent B &mdash; Angebots-Co-Pilot",
    status: "INTERN",
    statusType: "internal",
    url: SHAREPOINT_AI_HUB
  },
  {
    id: "ki-richtlinie",
    letter: "KI",
    name: "KI-Richtlinie (RoXtra)",
    status: "RICHTLINIE",
    statusType: "neutral",
    url: ROXTRA_DEFAULT_URL,
    settingsKey: "roxtraUrl"
  },
  {
    id: "ai-hub",
    letter: "H",
    name: "PS AI HUB",
    status: "FREIGEGEBEN",
    statusType: "internal",
    url: SHAREPOINT_AI_HUB
  }
];

// ----- Prompt-Bibliothek (entlang der Wertschoepfungskette) -----
// target legt fest, welches KI-Werkzeug nach "Im Tool oeffnen" gestartet wird:
//   copilot-m365 | copilot-web | researcher | analyst
const PROMPT_LIBRARY = [
  // -- Gespraechsvorbereitung --
  {
    id: "p01",
    category: "Gespraechsvorbereitung",
    title: "360-Grad-Briefing fuer Erstgespraech",
    target: "researcher",
    prompt:
      "Erstelle ein 360-Grad-Kundenbriefing fuer ein Erstgespraech mit {Kundenname}.\n" +
      "Liefere: Unternehmensprofil, juengste News (12 Monate), Strategie/Investitionen, Schluesselpersonen (Buying Center), aktuelle Pain Points, regulatorische Themen sowie 5 hochwertige Gespraechsoeffner.\n" +
      "Quellen mit Datum nennen."
  },
  {
    id: "p02",
    category: "Gespraechsvorbereitung",
    title: "Discovery-Call Agenda &amp; Fragenkatalog",
    target: "copilot-m365",
    prompt:
      "Erstelle eine 45-Minuten-Discovery-Call-Agenda fuer {Kundenname} mit Fokus {Loesungsfeld}.\n" +
      "Liefere Agenda, 10 SPIN-/MEDDPICC-Fragen, Erwartetes Bedarfssignal je Frage und Next-Best-Action."
  },
  {
    id: "p03",
    category: "Gespraechsvorbereitung",
    title: "Stakeholder-Mapping &amp; Buying-Center",
    target: "copilot-m365",
    prompt:
      "Analysiere das Buying Center von {Kundenname} fuer das Vorhaben {Vorhaben}.\n" +
      "Erzeuge eine Tabelle mit Rolle, Person, Einfluss (1-5), Haltung (Champion/Coach/Skeptiker), Botschaft je Stakeholder."
  },
  {
    id: "p04",
    category: "Gespraechsvorbereitung",
    title: "Battlecard vs. Wettbewerber",
    target: "researcher",
    prompt:
      "Erstelle eine Battlecard {EigenesAngebot} vs. {Wettbewerber}.\n" +
      "Inhalt: USPs, Schwachpunkte des Wettbewerbers, typische Einwaende und Konter, Referenzen, Preispositionierung."
  },

  // -- Text- / Mailanalyse --
  {
    id: "p05",
    category: "Text &amp; Mail",
    title: "E-Mail-Sentiment &amp; Buying Signals",
    target: "copilot-m365",
    prompt:
      "Analysiere die folgende Kunden-E-Mail.\n" +
      "Liefere: Sentiment (1-5), Kaufsignale, Risikosignale, Dringlichkeit, naechste empfohlene Aktion, sowie eine Antwort-Vorlage in professionellem deutschem Geschaeftston.\n\n" +
      "E-Mail:\n{Mailtext}"
  },
  {
    id: "p06",
    category: "Text &amp; Mail",
    title: "Antwortmail &mdash; mehrsprachig",
    target: "copilot-m365",
    prompt:
      "Erstelle eine professionelle Antwort auf folgende Anfrage in {Sprache}.\n" +
      "Tonalitaet: kompetent, knapp, kundenorientiert. Beziehe folgende Punkte ein: {Kernaussagen}.\n\n" +
      "Anfrage:\n{Mailtext}"
  },
  {
    id: "p07",
    category: "Text &amp; Mail",
    title: "Cold-Outreach-Sequenz (3 Stufen)",
    target: "copilot-m365",
    prompt:
      "Erstelle eine 3-stufige Outreach-Sequenz an {Zielperson} bei {Kundenname}.\n" +
      "Mail 1: Trigger-basiert. Mail 2: Mehrwert-Asset. Mail 3: Break-up.\n" +
      "Pro Mail max. 110 Woerter, klare CTA, kein Buzzword-Bingo."
  },
  {
    id: "p08",
    category: "Text &amp; Mail",
    title: "Meeting-Protokoll &amp; Action Items",
    target: "copilot-m365",
    prompt:
      "Fasse das folgende Gespraechsprotokoll/Transkript zusammen.\n" +
      "Liefere: Top-3-Erkenntnisse, Entscheidungen, Action Items mit Owner und Faelligkeit, offene Risiken, Folgetermin-Vorschlag.\n\n" +
      "Transkript:\n{Transkript}"
  },

  // -- Datenanalyse (Microsoft Agent) --
  {
    id: "p09",
    category: "Datenanalyse",
    title: "Pipeline-Health-Check",
    target: "analyst",
    prompt:
      "Bitte einen Pipeline-Health-Check fuer mein Vertriebsgebiet {Region} im Quartal {Quartal}.\n" +
      "Bewerte: Volumen vs. Ziel, Stage-Verteilung, Verweildauer, Risikodeals, Top-5 Gewinn-Wahrscheinlichkeiten.\n" +
      "Quelle: Dynamics-365-Sales-Daten."
  },
  {
    id: "p10",
    category: "Datenanalyse",
    title: "Forecast-Plausibilisierung",
    target: "analyst",
    prompt:
      "Plausibilisiere den aktuellen Forecast fuer {Geschaeftsbereich}.\n" +
      "Vergleiche Commit/Best Case/Worst Case, identifiziere ueberzogene Wahrscheinlichkeiten, schlage Korrekturen vor und nenne die Top-10 Deals mit hoechstem Forecast-Beitrag."
  },
  {
    id: "p11",
    category: "Datenanalyse",
    title: "Win/Loss-Mustererkennung",
    target: "analyst",
    prompt:
      "Analysiere die Win/Loss-Daten der letzten 12 Monate fuer {Loesungsfeld}.\n" +
      "Identifiziere Muster: Kundensegmente, Wettbewerber, Verlustgruende, Deal-Groessen, Zykluszeiten.\n" +
      "Liefere 5 priorisierte Verbesserungs-Hypothesen."
  },
  {
    id: "p12",
    category: "Datenanalyse",
    title: "Cross-/Upsell-Potenzialanalyse",
    target: "analyst",
    prompt:
      "Erstelle eine Cross-/Upsell-Analyse fuer Kundengruppe {Kundengruppe} basierend auf MSD- und SAC-Daten.\n" +
      "Liefere: Top-Potenziale je Account, empfohlene Loesung, Approach, Nutzenargumentation."
  },

  // -- Kunden- &amp; Wettbewerberanalyse (Researcher) --
  {
    id: "p13",
    category: "Kunden- &amp; Wettbewerberanalyse",
    title: "Tiefenrecherche Kundenstrategie",
    target: "researcher",
    prompt:
      "Fuehre eine Tiefenrecherche zur 3-Jahres-Strategie von {Kundenname} durch.\n" +
      "Quellen: Geschaeftsbericht, Capital-Markets-Day, Pressemitteilungen, LinkedIn-Posts der C-Ebene.\n" +
      "Liefere strategische Stossrichtungen, Investitionsfelder, Risiken, Andockpunkte fuer unsere Loesungen. Quellen mit Datum."
  },
  {
    id: "p14",
    category: "Kunden- &amp; Wettbewerberanalyse",
    title: "Wettbewerber-Profil &amp; Positionierung",
    target: "researcher",
    prompt:
      "Erstelle ein Wettbewerber-Profil zu {Wettbewerber}.\n" +
      "Liefere: Portfolio, Zielmaerkte, Preis- und Vertriebsmodell, juengste Deals/Referenzen, Schwaechen, Differenzierung gegenueber unserem Angebot. Mit Quellen."
  },
  {
    id: "p15",
    category: "Kunden- &amp; Wettbewerberanalyse",
    title: "Markt-/Branchentrend-Briefing",
    target: "researcher",
    prompt:
      "Erstelle ein Branchentrend-Briefing fuer {Branche}.\n" +
      "Inhalt: Top-5-Trends 24 Monate, regulatorische Treiber, Investitionsschwerpunkte, Implikationen fuer unsere Loesungen, 3 Vertriebshebel."
  },
  {
    id: "p16",
    category: "Kunden- &amp; Wettbewerberanalyse",
    title: "Trigger-Event-Monitor",
    target: "researcher",
    prompt:
      "Recherchiere Trigger-Events der letzten 90 Tage zu {Kundenliste}.\n" +
      "Pro Kunde: Event, Datum, Quelle, Sales-Implikation, empfohlener Outreach-Aufhaenger."
  },

  // -- Angebot &amp; Verhandlung --
  {
    id: "p17",
    category: "Angebot &amp; Verhandlung",
    title: "Angebots-Executive-Summary",
    target: "copilot-m365",
    prompt:
      "Erstelle eine Executive Summary (max. 1 Seite) fuer ein Angebot an {Kundenname}.\n" +
      "Inhalt: Ausgangslage, Loesung, Nutzen quantifiziert, Differenzierung, Investition, naechste Schritte."
  },
  {
    id: "p18",
    category: "Angebot &amp; Verhandlung",
    title: "Einwandbehandlung",
    target: "copilot-m365",
    prompt:
      "Liefere zu folgendem Einwand 3 Antwortvarianten (kurz/balanciert/ausfuehrlich) plus Folgefrage zur Vertiefung.\n\n" +
      "Einwand: {Einwand}\nKontext: {Kontext}"
  },
  {
    id: "p19",
    category: "Angebot &amp; Verhandlung",
    title: "Verhandlungsstrategie &amp; ZOPA",
    target: "copilot-m365",
    prompt:
      "Entwirf eine Verhandlungsstrategie fuer {Dealname}.\n" +
      "Liefere: Ziele, BATNA, ZOPA, Variablen mit Tradeable-Wert, Eroeffnung, Konzessionspfad, Risiken."
  },

  // -- After Sales / Customer Success --
  {
    id: "p20",
    category: "After Sales",
    title: "QBR-Vorbereitung",
    target: "copilot-m365",
    prompt:
      "Bereite das Quarterly Business Review fuer {Kundenname} vor.\n" +
      "Inhalt: Erbrachte Leistungen Q-1, Erfolge in Zahlen, offene Themen, Roadmap Q+1, Cross-/Upsell-Vorschlaege, gewuenschte Entscheidungen."
  }
];

const PROMPT_CATEGORIES = [
  "Alle",
  "Gespraechsvorbereitung",
  "Text &amp; Mail",
  "Datenanalyse",
  "Kunden- &amp; Wettbewerberanalyse",
  "Angebot &amp; Verhandlung",
  "After Sales"
];

// ----- Sales Flows -----
const SALES_FLOWS = [
  {
    id: "go-forward",
    title: "Go Forward Sales",
    tag: "Pipeline",
    description:
      "Stoesst die zentrale Go-Forward-Sales-Auswertung an: aktualisiert Forecast-Validierung, Stage-Bereinigung und Account-Plan-Status.",
    subject: "#Go Forward Sales#",
    body: "Bitte den Go-Forward-Sales-Flow fuer den anfragenden Vertriebsmitarbeiter ausfuehren. Danke."
  },
  {
    id: "deal-review",
    title: "Strategic Deal Review",
    tag: "Deal Desk",
    description:
      "Initiiert eine Deal-Review-Vorbereitung mit MEDDPICC-Scoring, Risikobewertung und Approval-Routing.",
    subject: "#Strategic Deal Review#",
    body: "Bitte Deal-Review fuer den unten genannten Opportunity-Datensatz vorbereiten."
  },
  {
    id: "account-plan-refresh",
    title: "Account Plan Refresh &mdash; TOP 20",
    tag: "Account Mgmt",
    description:
      "Aktualisiert den Account-Plan eines TOP-20-Kunden inklusive Stakeholder-Map, Whitespace und Cross-Sell-Hypothesen.",
    subject: "#Account Plan Refresh TOP20#",
    body: "Bitte den Account-Plan fuer folgenden TOP-20 Kunden aktualisieren: {Kundenname}"
  },
  {
    id: "lost-deal-debrief",
    title: "Lost Deal Debrief",
    tag: "Win/Loss",
    description:
      "Triggert ein strukturiertes Debrief verlorener Opportunities zur Win/Loss-Analyse und Erkenntnistransfer.",
    subject: "#Lost Deal Debrief#",
    body: "Bitte Lost-Deal-Debrief fuer Opportunity {OpportunityID} starten."
  },
  {
    id: "renewal-watch",
    title: "Renewal Watch (T-90)",
    tag: "Customer Success",
    description:
      "Aktiviert den Renewal-Watchlist-Prozess fuer alle Vertraege mit Endedatum innerhalb der naechsten 90 Tage.",
    subject: "#Renewal Watch T-90#",
    body: "Bitte Renewal-Watch fuer mein Portfolio aktivieren."
  }
];

// ----- TOP 20 Kunden -----
// Die Liste ist als Vorlage zu verstehen - bitte mit den realen TOP-20
// Account-Daten aus MSD / Account-Plan ueberschreiben.
const TOP_CUSTOMERS = [
  { id: "k01", rank: 1,  name: "Alpha Industries AG",        industry: "Industrial Manufacturing", region: "DACH",      revenue: "12.4 Mio EUR", focus: "Digital Twin, MRO Services" },
  { id: "k02", rank: 2,  name: "Beta Energy SE",             industry: "Energy &amp; Utilities",   region: "DACH",      revenue: "10.1 Mio EUR", focus: "Hydrogen Certification, Grid Inspection" },
  { id: "k03", rank: 3,  name: "Gamma Mobility GmbH",        industry: "Automotive",               region: "DACH",      revenue: "9.8 Mio EUR",  focus: "ADAS Type Approval, Battery Safety" },
  { id: "k04", rank: 4,  name: "Delta Pharma Holding",       industry: "Life Sciences",            region: "EMEA",      revenue: "8.7 Mio EUR",  focus: "GxP Audits, MDR/IVDR" },
  { id: "k05", rank: 5,  name: "Epsilon Logistics Group",    industry: "Logistics",                region: "EMEA",      revenue: "7.9 Mio EUR",  focus: "Fleet Compliance, Cyber for OT" },
  { id: "k06", rank: 6,  name: "Zeta Chemicals AG",          industry: "Chemicals",                region: "DACH",      revenue: "7.2 Mio EUR",  focus: "Process Safety, REACH" },
  { id: "k07", rank: 7,  name: "Eta Aerospace Ltd.",         industry: "Aerospace",                region: "UK&amp;I",  revenue: "6.8 Mio EUR",  focus: "EASA Part 145, NDT" },
  { id: "k08", rank: 8,  name: "Theta Rail Systems",         industry: "Rail",                     region: "EU",        revenue: "6.3 Mio EUR",  focus: "TSI Conformity, RAMS" },
  { id: "k09", rank: 9,  name: "Iota Renewables PLC",        industry: "Renewables",               region: "EMEA",      revenue: "6.0 Mio EUR",  focus: "Wind Site Cert, PV Performance" },
  { id: "k10", rank: 10, name: "Kappa Food Industries",      industry: "Food &amp; Beverage",      region: "DACH",      revenue: "5.6 Mio EUR",  focus: "FSSC 22000, Sustainability" },
  { id: "k11", rank: 11, name: "Lambda Tech Holding",        industry: "ICT",                      region: "EMEA",      revenue: "5.4 Mio EUR",  focus: "Cyber Pen-Test, ISO 27001" },
  { id: "k12", rank: 12, name: "My Mobility Services",       industry: "Mobility",                 region: "DACH",      revenue: "5.1 Mio EUR",  focus: "Charging Infra, Smart City" },
  { id: "k13", rank: 13, name: "Nu Construction SE",         industry: "Construction",             region: "EU",        revenue: "4.9 Mio EUR",  focus: "Real Estate ESG, Building Cert" },
  { id: "k14", rank: 14, name: "Xi Agro Holding",            industry: "Agriculture",              region: "EU",        revenue: "4.6 Mio EUR",  focus: "Carbon Farming, Supply Chain" },
  { id: "k15", rank: 15, name: "Omicron Banking AG",         industry: "Financial Services",       region: "DACH",      revenue: "4.3 Mio EUR",  focus: "DORA, Operational Resilience" },
  { id: "k16", rank: 16, name: "Pi Defense Systems",         industry: "Defense",                  region: "EMEA",      revenue: "4.1 Mio EUR",  focus: "Cyber for Defense, Audits" },
  { id: "k17", rank: 17, name: "Rho Maritime Group",         industry: "Maritime",                 region: "EU",        revenue: "3.8 Mio EUR",  focus: "Class &amp; Statutory, Decarb" },
  { id: "k18", rank: 18, name: "Sigma MedTech AG",           industry: "Medical Devices",          region: "DACH",      revenue: "3.5 Mio EUR",  focus: "MDR, Notified Body Services" },
  { id: "k19", rank: 19, name: "Tau Retail Holding",         industry: "Retail",                   region: "EU",        revenue: "3.2 Mio EUR",  focus: "Product Safety, Supply Chain" },
  { id: "k20", rank: 20, name: "Upsilon Smart Cities Inc.",  industry: "Public Sector",            region: "EMEA",      revenue: "3.0 Mio EUR",  focus: "Cyber, Charging, Mobility" }
];

const TOP_CUSTOMERS_DETAIL = {
  // Default profile builder - the same shape is generated for every customer.
  // Overrides per id can be added here when account intelligence is available.
};

// ----- Sales Fokus pro Geschaeftsjahr -----
const SALES_FOCUS = [
  {
    year: 2025,
    headline: "Konsolidierung &amp; Cross-Selling",
    budget: "120 Mio EUR Sales-Budget",
    bullets: [
      "Fokus auf Bestandskundenausbau (TOP 100), Net Revenue Retention &gt; 110 %",
      "Cross-Selling Cyber x Industrial Services",
      "Pipeline-Hygiene: Stage-Definition standardisieren",
      "Roll-out Sales Cockpit + KI-Assistenten"
    ]
  },
  {
    year: 2026,
    headline: "Skalierung der KI-gestuetzten Vertriebsprozesse",
    budget: "135 Mio EUR Sales-Budget",
    bullets: [
      "Roll-out Researcher- &amp; Analyst-Agenten in allen Regionen",
      "Verdopplung qualifizierter Outbound-Touches je AE",
      "Win-Rate +5 PP durch Promptbibliothek &amp; Battlecards",
      "Account-Plan-Refresh quartalsweise fuer TOP 20"
    ]
  },
  {
    year: 2027,
    headline: "Loesungsverkauf &amp; Industrie-Verticals",
    budget: "150 Mio EUR Sales-Budget",
    bullets: [
      "Vertikalisierte Go-to-Markets: Energy, Mobility, Life Sciences",
      "Solution-Selling-Zertifizierung fuer 100 % AE",
      "ARR-Anteil an Total Sales &gt; 35 %",
      "Strategische Allianzen mit Hyperscalern"
    ]
  },
  {
    year: 2028,
    headline: "Hyperautomation im Sales Cycle",
    budget: "170 Mio EUR Sales-Budget",
    bullets: [
      "End-to-End Automatisierung Lead-to-Cash",
      "Predictive Forecasting mit &gt; 90 % Accuracy",
      "AI-First Account-Plans mit kontinuierlichem Update",
      "Talent-Programm: Sales x Data Science"
    ]
  }
];

window.SALES_DATA = {
  SHAREPOINT_AI_HUB,
  ROXTRA_DEFAULT_URL,
  AUTOMATION_INBOX_DEFAULT,
  COPILOT_M365,
  COPILOT_WEB,
  RESEARCHER_AGENT,
  ANALYST_AGENT,
  PLATFORMS,
  REPORTING,
  KI_TOOLS,
  PROMPT_LIBRARY,
  PROMPT_CATEGORIES,
  SALES_FLOWS,
  TOP_CUSTOMERS,
  TOP_CUSTOMERS_DETAIL,
  SALES_FOCUS
};
