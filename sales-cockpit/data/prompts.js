// 20 kuratierte Sales-Prompts entlang der Wertschoepfungskette.
// target: welcher KI-Endpunkt soll gestartet werden:
//   - "copilot"    -> Microsoft 365 Copilot Chat
//   - "agent"      -> Microsoft Data Agent (Datenanalyse)
//   - "researcher" -> Microsoft Researcher (Kunden/Wettbewerb)

const SALES_PROMPTS = [
  // --- Gespraechsvorbereitung ---
  {
    id: "prep-01",
    category: "preparation",
    categoryLabel: "Gespraechsvorbereitung",
    title: "Kunden-Briefing fuer Erstgespraech",
    target: "copilot",
    prompt: "Erstelle ein strukturiertes Kunden-Briefing fuer ein Erstgespraech mit {KUNDE}. Beruecksichtige: Unternehmensprofil, juengste Nachrichten (letzte 6 Monate), relevante Stakeholder, potenzielle Pain-Points im Bereich {BRANCHE/THEMA}, moegliche Einstiegsfragen und drei konkrete Gespraechshaken. Format: Management-Summary + Bullet-Liste, max. 1 Seite."
  },
  {
    id: "prep-02",
    category: "preparation",
    categoryLabel: "Gespraechsvorbereitung",
    title: "Stakeholder-Mapping",
    target: "copilot",
    prompt: "Erstelle ein Stakeholder-Mapping fuer {KUNDE}. Identifiziere Entscheider, Influencer, Gatekeeper und Champion. Pro Stakeholder: Rolle, Einfluss (hoch/mittel/niedrig), Beziehung zu uns, wahrscheinliche Motivation, empfohlene Ansprache. Gib eine priorisierte Kontakt-Reihenfolge."
  },
  {
    id: "prep-03",
    category: "preparation",
    categoryLabel: "Gespraechsvorbereitung",
    title: "Discovery-Fragen generieren",
    target: "copilot",
    prompt: "Formuliere 10 hochqualitative Discovery-Fragen fuer einen Termin mit {KUNDE} im Kontext {THEMA}. Gruppiere nach: Ist-Situation, Pain-Points, Zielbild, Entscheidungsprozess, Budget/Timing. Jede Frage offen formuliert und auf C-Level-Sprache abgestimmt."
  },
  {
    id: "prep-04",
    category: "preparation",
    categoryLabel: "Gespraechsvorbereitung",
    title: "Meeting-Agenda professionalisieren",
    target: "copilot",
    prompt: "Erstelle eine professionelle Meeting-Agenda fuer ein Strategie-Gespraech mit {KUNDE}. Ziel: {ZIEL}. Dauer: {DAUER}. Teilnehmer: {TEILNEHMER}. Format: Zeitlich getaktete Agenda mit Owner, Ziel-Outcome und Vorbereitungshinweisen fuer jeden Agenda-Punkt."
  },

  // --- Text & Mail ---
  {
    id: "comm-01",
    category: "communication",
    categoryLabel: "Text &amp; Mail",
    title: "Text-/Mail-Analyse &mdash; Intent &amp; Signale",
    target: "copilot",
    prompt: "Analysiere die folgende Kundenkommunikation und extrahiere: (1) expliziten Intent, (2) implizite Signale / Zwischen-Toene, (3) erkannte Pain-Points, (4) Buying-Signals, (5) empfohlene Reaktion inkl. Dringlichkeit (hoch/mittel/niedrig). Text:\n\n{TEXT_EINFUEGEN}"
  },
  {
    id: "comm-02",
    category: "communication",
    categoryLabel: "Text &amp; Mail",
    title: "Antwort-Mail verfassen (professionell)",
    target: "copilot",
    prompt: "Verfasse eine professionelle, praegnante Antwort-Mail an {EMPFAENGER}. Kontext: {KONTEXT}. Ziel der Mail: {ZIEL}. Tonalitaet: verbindlich, loesungsorientiert, ohne Floskeln. Max. 120 Woerter. Schliesse mit einem klaren Next-Step."
  },
  {
    id: "comm-03",
    category: "communication",
    categoryLabel: "Text &amp; Mail",
    title: "Cold-Outreach fuer C-Level",
    target: "copilot",
    prompt: "Schreibe eine Cold-Outreach-Mail an {C_LEVEL_NAME} bei {KUNDE}. Aufhaenger: {TRIGGER_EVENT}. Value-Proposition: {VALUE_PROP}. Stil: kurz, relevant, ein konkreter Call-to-Action. Keine generischen Floskeln. Betreffzeile in max. 6 Woertern."
  },
  {
    id: "comm-04",
    category: "communication",
    categoryLabel: "Text &amp; Mail",
    title: "Gespraechs-Zusammenfassung",
    target: "copilot",
    prompt: "Erstelle aus folgenden Gespraechsnotizen eine strukturierte Zusammenfassung fuer den Kunden: Management-Summary (3 Saetze), vereinbarte Naechste Schritte (mit Owner + Termin), offene Punkte. Gespraechsnotizen:\n\n{NOTIZEN_EINFUEGEN}"
  },

  // --- Datenanalyse (Microsoft Data Agent) ---
  {
    id: "data-01",
    category: "analysis",
    categoryLabel: "Datenanalyse",
    title: "Pipeline-Health &mdash; Quartals-Deep-Dive",
    target: "agent",
    prompt: "Analysiere die aktuelle Sales-Pipeline fuer {REGION/TEAM} im laufenden Quartal. Zeige: (1) Gesamtvolumen nach Stage, (2) Conversion-Rates je Stage, (3) Deals at Risk (>60 Tage ohne Progress), (4) Top-5 Opportunities nach Volumen, (5) Forecast-Kategorien (Commit / Best Case / Upside). Visualisiere als Dashboard."
  },
  {
    id: "data-02",
    category: "analysis",
    categoryLabel: "Datenanalyse",
    title: "Win/Loss-Analyse je Produktlinie",
    target: "agent",
    prompt: "Fuehre eine Win/Loss-Analyse fuer die letzten 12 Monate durch. Dimensionen: Produktlinie, Branche, Deal-Size-Cluster (S/M/L), Wettbewerber. Zeige Win-Rate, durchschnittliche Sales-Cycle-Dauer, haeufigste Loss-Reasons. Leite 3 konkrete Handlungsempfehlungen ab."
  },
  {
    id: "data-03",
    category: "analysis",
    categoryLabel: "Datenanalyse",
    title: "Kunden-Whitespace &mdash; Cross-/Upsell-Potenziale",
    target: "agent",
    prompt: "Identifiziere Whitespace-Potenziale im bestehenden Kundenportfolio. Fuer TOP-20-Kunden: welche Produkte/Services sind bereits gekauft, welche nicht, welche Peer-Kunden haben die nicht gekauften Produkte in aehnlicher Konstellation? Ausgabe: Priorisierte Cross-/Upsell-Liste mit geschaetztem Potenzial."
  },
  {
    id: "data-04",
    category: "analysis",
    categoryLabel: "Datenanalyse",
    title: "Forecast-Abweichungsanalyse",
    target: "agent",
    prompt: "Vergleiche Forecast vs. Ist-Abschluss der letzten 4 Quartale je Sales-Rep und Region. Zeige: Forecast-Accuracy, systematische Ueber-/Unterschaetzung, Ausreisser. Markiere Rep/Region-Kombinationen mit wiederholt geringer Accuracy. Visualisierung als Heatmap."
  },
  {
    id: "data-05",
    category: "analysis",
    categoryLabel: "Datenanalyse",
    title: "Deal-Velocity &amp; Bottleneck-Analyse",
    target: "agent",
    prompt: "Analysiere die Deal-Velocity ueber alle offenen Opportunities. Zeige die durchschnittliche Verweildauer je Sales-Stage und identifiziere Bottleneck-Stages. Vergleiche mit Top-Performer-Benchmarks. Schlage 3 Prozess-Optimierungen vor."
  },

  // --- Kunden / Wettbewerber Research (Microsoft Researcher) ---
  {
    id: "res-01",
    category: "research",
    categoryLabel: "Kunden &amp; Wettbewerber",
    title: "Kunden-Deep-Dive &mdash; 360-Grad-Profil",
    target: "researcher",
    prompt: "Erstelle ein 360-Grad-Profil zu {KUNDE}. Abschnitte: (1) Unternehmensueberblick (Umsatz, Mitarbeiter, Standorte), (2) strategische Prioritaeten aus aktuellen Statements (12 Monate), (3) juengste M&A-/Investment-Aktivitaeten, (4) relevante Regulatorik, (5) Tech-Stack-Hinweise, (6) Pain-Points & Chancen fuer uns, (7) Quellen-Liste. Zitate mit Quellen."
  },
  {
    id: "res-02",
    category: "research",
    categoryLabel: "Kunden &amp; Wettbewerber",
    title: "Wettbewerber-Scan",
    target: "researcher",
    prompt: "Vergleiche den Wettbewerber {WETTBEWERBER} mit uns im Segment {SEGMENT}. Zeige: Produkt-Portfolio, Preis-Positionierung (falls oeffentlich), Differenzierungsmerkmale, juengste Pressemitteilungen, Kundenreferenzen, Staerken/Schwaechen. Liefere eine Battle-Card mit Gegen-Argumentation."
  },
  {
    id: "res-03",
    category: "research",
    categoryLabel: "Kunden &amp; Wettbewerber",
    title: "Marktsignale &amp; Trigger-Events",
    target: "researcher",
    prompt: "Recherchiere Trigger-Events der letzten 90 Tage fuer {KUNDE} oder Branche {BRANCHE}: Fuehrungswechsel, M&A, Restrukturierung, neue Standorte, Regulatorik, Technologie-Rollouts. Jeder Trigger mit Quelle, Datum und Einschaetzung des Sales-Potenzials."
  },
  {
    id: "res-04",
    category: "research",
    categoryLabel: "Kunden &amp; Wettbewerber",
    title: "Branchen-Benchmark",
    target: "researcher",
    prompt: "Liefere einen Branchen-Benchmark fuer {BRANCHE} mit Fokus auf {THEMA}. Abschnitte: Marktgroesse & Wachstum, Top-Player, Trends, regulatorische Treiber, Investitionsschwerpunkte, Implikationen fuer unsere Sales-Strategie. Alle Zahlen mit Quelle."
  },

  // --- Angebot & Abschluss ---
  {
    id: "offer-01",
    category: "offer",
    categoryLabel: "Angebot &amp; Abschluss",
    title: "Business-Case fuer den Kunden",
    target: "copilot",
    prompt: "Erstelle einen Business-Case fuer {KUNDE} zum Thema {LOESUNG}. Struktur: (1) Ausgangslage, (2) Loesungsansatz, (3) Quantifizierter Nutzen (KPIs, TCO, ROI, Payback), (4) Implementierungs-Roadmap, (5) Risiken & Mitigation. Tonalitaet: C-Level, zahlengetrieben."
  },
  {
    id: "offer-02",
    category: "offer",
    categoryLabel: "Angebot &amp; Abschluss",
    title: "Einwand-Behandlung vorbereiten",
    target: "copilot",
    prompt: "Antizipiere die 5 wahrscheinlichsten Einwaende von {KUNDE} zu unserem Angebot im Bereich {THEMA}. Pro Einwand: Hintergrund, empfohlene Reaktion (3 Saetze), Beweis/Referenz, Re-Frame-Angebot. Stil: souveraen, konsultativ, keine Defensive."
  },

  // --- Follow-Up & Retention ---
  {
    id: "follow-01",
    category: "followup",
    categoryLabel: "Follow-Up &amp; Retention",
    title: "Account-Review &mdash; Quartals-Update fuer Kunde",
    target: "copilot",
    prompt: "Erstelle ein Quartals-Account-Review fuer {KUNDE}. Abschnitte: erzielte Outcomes, Nutzungs- und Adoption-KPIs, offene Themen, Roadmap der naechsten 90 Tage, empfohlene Next-Best-Actions. Executive-Ready Format."
  },
  {
    id: "follow-02",
    category: "followup",
    categoryLabel: "Follow-Up &amp; Retention",
    title: "Churn-Risiko-Assessment",
    target: "agent",
    prompt: "Bewerte das Churn-Risiko fuer {KUNDE} anhand interner Daten: Aktivitaets-Trend (90 Tage), Ticket-Volumen, NPS, Vertragsendtermin, offene Forderungen. Ausgabe: Risiko-Score (gruen/gelb/rot), Treiber, 3 konkrete Retention-Massnahmen mit Owner."
  },
];
