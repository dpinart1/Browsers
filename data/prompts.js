/* =====================================================
   PROMPT-LIBRARY — Entlang der Vertriebs-Wertschöpfungskette
   20 kuratierte Prompts für Sales-Teams
   ===================================================== */

const SALES_PROMPTS = [
  /* ---------- LEAD & RESEARCH ---------- */
  {
    id: "lead-qualifizierung",
    category: "lead",
    categoryLabel: "Lead & Research",
    target: "copilot",
    title: "Lead-Qualifizierung (BANT+)",
    description: "Strukturierte Qualifizierung eines Leads anhand Budget, Authority, Need, Timing sowie Fit-Kriterien.",
    prompt: "Agiere als erfahrener Enterprise Sales Manager. Qualifiziere den folgenden Lead entlang des BANT-Frameworks (Budget, Authority, Need, Timing) und ergänze Fit-Kriterien (Strategie-Fit, Produkt-Fit, Compliance-Fit).\n\nLead-Informationen:\n[LEAD-DATEN EINFÜGEN]\n\nLiefere:\n1. BANT-Scorecard (je Dimension 1–5 mit Begründung)\n2. Gesamt-Lead-Score (0–100)\n3. Top-3-Risiken und empfohlene nächste Schritte (next best actions)\n4. Empfohlene Stakeholder für das Follow-up."
  },
  {
    id: "account-research",
    category: "lead",
    categoryLabel: "Lead & Research",
    target: "copilot",
    title: "Account-Research / Kundensteckbrief",
    description: "Erstellt einen strukturierten Kundensteckbrief inkl. Geschäftsmodell, Stakeholdern und Trigger-Events.",
    prompt: "Erstelle einen strukturierten Kundensteckbrief für folgendes Unternehmen:\n\n[UNTERNEHMEN EINFÜGEN]\n\nStruktur:\n- Unternehmen & Geschäftsmodell\n- Kernmärkte & Wettbewerbsposition\n- Relevante Stakeholder (Rolle, Funktion)\n- Strategische Initiativen & Trigger-Events (letzte 12 Monate)\n- Regulatorisches & ESG-Profil\n- Potenzielle Einstiegsthemen für unser Portfolio\n- Hypothesen für den ersten Termin"
  },
  {
    id: "wettbewerbs-profil",
    category: "lead",
    categoryLabel: "Lead & Research",
    target: "copilot",
    title: "Wettbewerbsprofil kompakt",
    description: "Kompakte Gegenüberstellung eines Wettbewerbers zur eigenen Positionierung.",
    prompt: "Erstelle ein kompaktes Wettbewerbsprofil zu [WETTBEWERBER] im Kontext [ANGEBOTSTHEMA].\n\nStruktur:\n- Portfolio & USP des Wettbewerbers\n- Stärken und Schwächen\n- Typische Gewinn-/Verlust-Muster gegen diesen Wettbewerber\n- 5 konkrete Battlecard-Argumente für unser Angebot\n- Empfehlung zur Positionierung im nächsten Kundengespräch"
  },

  /* ---------- GESPRÄCHSVORBEREITUNG ---------- */
  {
    id: "discovery-call",
    category: "gespraech",
    categoryLabel: "Gesprächsvorbereitung",
    target: "copilot",
    title: "Gesprächsvorbereitung — Discovery Call",
    description: "Vollständige Vorbereitung eines Discovery Calls inkl. Hypothesen, Fragen und Zielbild.",
    prompt: "Bereite einen Discovery Call mit [KUNDE] vor. Kontext: [HINTERGRUND/ANLASS].\n\nLiefere:\n1. 3 Hypothesen zu Business-Prioritäten des Kunden\n2. 10 offene Discovery-Fragen (Pain, Impact, Ziel, Entscheidungsprozess)\n3. Empfohlenes Call-Ziel (Single Objective) + Fallback-Ziel\n4. 3 potenzielle Einwände und empfohlene Reaktionen\n5. Ideen für eine professionelle Eröffnung (Small Talk ausgeschlossen)"
  },
  {
    id: "stakeholder-mapping",
    category: "gespraech",
    categoryLabel: "Gesprächsvorbereitung",
    target: "copilot",
    title: "Stakeholder-Mapping",
    description: "Systematische Stakeholder-Analyse inkl. Einfluss, Haltung und Engagement-Strategie.",
    prompt: "Erstelle ein Stakeholder-Mapping für den folgenden Deal:\n\nDeal: [DEAL-NAME]\nBekannte Stakeholder: [LISTE]\n\nFür jeden Stakeholder:\n- Rolle (Economic Buyer, Technical Buyer, User, Coach, Blocker)\n- Einfluss (hoch/mittel/niedrig)\n- Haltung zu uns (Champion / Neutral / Skeptiker)\n- Persönliche und rationale Motivation\n- Empfohlene Engagement-Aktion für die nächsten 14 Tage\n\nErgänze: Wer fehlt vermutlich und wie erreichen wir ihn?"
  },
  {
    id: "meeting-agenda",
    category: "gespraech",
    categoryLabel: "Gesprächsvorbereitung",
    target: "copilot",
    title: "Meeting-Agenda mit Outcome-Fokus",
    description: "Outcome-orientierte Agenda mit klaren Zielen, Zeitboxen und Entscheidungen.",
    prompt: "Erstelle eine outcome-orientierte Meeting-Agenda für:\n\nTeilnehmer: [NAMEN/ROLLEN]\nDauer: [MINUTEN]\nThema: [THEMA]\n\nFormat:\n- Pre-Read (max. 3 Bullet Points)\n- Klares Meeting-Ziel (eine Entscheidung oder ein Ergebnis)\n- Agendapunkte mit Zeitbox, Owner und erwartetem Outcome\n- 3 Leit-Fragen zur Diskussion\n- Exit-Kriterien (woran erkennen wir Erfolg?)"
  },

  /* ---------- ANGEBOT & VALUE ---------- */
  {
    id: "value-proposition",
    category: "angebot",
    categoryLabel: "Angebot & Value",
    target: "copilot",
    title: "Value Proposition Canvas",
    description: "Kundenindividuelle Value Proposition entlang Pains, Gains und Jobs-to-be-Done.",
    prompt: "Entwickle eine kundenindividuelle Value Proposition für [KUNDE] im Thema [LÖSUNG].\n\nStruktur (Value Proposition Canvas):\n- Jobs-to-be-Done des Kunden (funktional, emotional, sozial)\n- Pains (Top 5) und Gains (Top 5)\n- Pain Relievers und Gain Creators unseres Angebots\n- Finaler 3-Satz-Elevator-Pitch\n- Quantifizierter Nutzen (Euro, Zeit, Risiko)"
  },
  {
    id: "angebotsstruktur",
    category: "angebot",
    categoryLabel: "Angebot & Value",
    target: "copilot",
    title: "Angebotsstruktur generieren",
    description: "Gliederung eines überzeugenden Enterprise-Angebots mit Win-Themen.",
    prompt: "Erstelle die Gliederung eines Enterprise-Angebots für:\n\nKunde: [KUNDE]\nUmfang: [LEISTUNG]\nVolumen: [EUR]\n\nLiefere:\n1. Executive Summary (1 Seite) mit Business-Impact\n2. Verständnis der Kundensituation (inkl. Zitat-Platzhalter)\n3. Lösungsarchitektur und Umsetzungsplan\n4. Nachweise (Referenzen, Zertifikate, Case Studies)\n5. Kommerzielle Konditionen und Optionen\n6. Win-Themen, die sich durch das gesamte Angebot ziehen"
  },
  {
    id: "roi-kalkulation",
    category: "angebot",
    categoryLabel: "Angebot & Value",
    target: "copilot",
    title: "ROI- / Business-Case-Kalkulation",
    description: "Strukturierter Business Case mit Nutzenhebeln, Annahmen und Sensitivitäten.",
    prompt: "Baue einen strukturierten Business Case für [LÖSUNG] bei [KUNDE].\n\nInhalt:\n- Ausgangslage und Baseline-KPIs\n- Nutzenhebel (Umsatz-Uplift, Kosten-Reduktion, Risiko-Minderung, Compliance)\n- Annahmen mit Quellen/Platzhaltern\n- 3-Jahres-Cashflow, ROI, Payback\n- Sensitivitätsanalyse (Best / Base / Worst)\n- Empfohlene Steuerungs-KPIs nach Go-Live"
  },

  /* ---------- VERHANDLUNG ---------- */
  {
    id: "einwandbehandlung",
    category: "verhandlung",
    categoryLabel: "Verhandlung",
    target: "copilot",
    title: "Einwandbehandlung",
    description: "Professionelle Reaktionen auf typische Einwände nach dem Prinzip ‚Hear–Understand–Respond‘.",
    prompt: "Bearbeite folgenden Einwand professionell nach dem Prinzip Hear–Understand–Respond:\n\nEinwand: [EINWAND]\nKontext: [DEAL/SITUATION]\n\nLiefere:\n1. 3 empathische Eröffnungen (Hear)\n2. 3 präzisierende Rückfragen (Understand)\n3. 3 differenzierte Antwortmuster (Respond): logisch, wirtschaftlich, erfahrungsbasiert\n4. Formulierung, die das Gespräch in Richtung Commitment lenkt"
  },
  {
    id: "verhandlungsstrategie",
    category: "verhandlung",
    categoryLabel: "Verhandlung",
    target: "copilot",
    title: "Verhandlungsstrategie",
    description: "Strukturierte Verhandlungsvorbereitung mit ZOPA, BATNA und Konzessions-Plan.",
    prompt: "Entwickle eine Verhandlungsstrategie für folgenden Deal:\n\nDeal: [DEAL-NAME]\nUnsere Ziele: [ZIELE]\nVermutete Kundenziele: [ZIELE]\n\nLiefere:\n- Unsere ZOPA (Zone of Possible Agreement) und BATNA\n- Vermutete ZOPA / BATNA des Kunden\n- Konzessions-Plan (welche Zugeständnisse, in welcher Reihenfolge, im Tausch wogegen)\n- 3 Rote Linien, die nicht überschritten werden dürfen\n- Empfohlene Eröffnungsposition"
  },
  {
    id: "deal-review",
    category: "verhandlung",
    categoryLabel: "Verhandlung",
    target: "copilot",
    title: "Deal-Review (MEDDPICC)",
    description: "Diagnostischer Deal-Review entlang des MEDDPICC-Frameworks.",
    prompt: "Führe einen Deal-Review nach MEDDPICC durch:\n\nDeal: [DEAL-NAME]\nAktueller Stand: [STATUS]\n\nBewerte pro Dimension (Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify Pain, Champion, Competition) mit:\n- Status (rot/gelb/grün)\n- 1–2 Sätzen Begründung\n- Konkreter nächster Schritt\n\nSchließe mit einer Gesamteinschätzung (Win-Wahrscheinlichkeit) und den 3 wichtigsten Hebeln zur Erhöhung der Win-Rate."
  },

  /* ---------- KOMMUNIKATION ---------- */
  {
    id: "follow-up-email",
    category: "kommunikation",
    categoryLabel: "Kommunikation",
    target: "copilot",
    title: "Follow-Up E-Mail nach Termin",
    description: "Professionelle Follow-Up-Mail mit Zusammenfassung, Commitments und nächsten Schritten.",
    prompt: "Formuliere eine professionelle Follow-Up E-Mail nach einem Kundentermin.\n\nKontext:\nKunde: [NAME, ROLLE]\nThema: [THEMA]\nKernpunkte des Gesprächs: [STICHWORTE]\nVereinbarte nächste Schritte: [LISTE]\n\nAnforderungen:\n- Tonalität: professionell, wertschätzend, prägnant\n- Struktur: Dank – Kernpunkte – vereinbarte nächste Schritte – klarer Call-to-Action – Unterschrift\n- Maximale Länge: 180 Wörter\n- Deutsche Geschäftskorrespondenz"
  },
  {
    id: "mail-analyse",
    category: "kommunikation",
    categoryLabel: "Kommunikation",
    target: "copilot",
    title: "Text- / E-Mail-Analyse",
    description: "Analyse einer Kundenmail auf Intention, Tonalität, Risiken und empfohlene Antwort.",
    prompt: "Analysiere die folgende E-Mail / den folgenden Text eines Kunden:\n\n[TEXT EINFÜGEN]\n\nLiefere:\n1. Kernaussage in einem Satz\n2. Explizite und implizite Erwartungen des Absenders\n3. Tonalität und mögliche emotionale Lage\n4. Risiken und Chancen in diesem Austausch\n5. Empfohlene Antwortstrategie\n6. Konkreter Antwortentwurf (max. 150 Wörter, professionell, deutsch)"
  },
  {
    id: "meeting-summary",
    category: "kommunikation",
    categoryLabel: "Kommunikation",
    target: "copilot",
    title: "Meeting-Summary verdichten",
    description: "Verdichtete Zusammenfassung eines Gesprächs mit Entscheidungen und Aktionen.",
    prompt: "Verdichte das folgende Meeting-Protokoll zu einer Management-tauglichen Zusammenfassung.\n\nProtokoll / Notizen:\n[TEXT EINFÜGEN]\n\nAusgabe:\n- Executive Summary (3 Sätze)\n- Getroffene Entscheidungen (Bulletliste)\n- Offene Punkte (Bulletliste)\n- Actions mit Owner und Termin (Tabelle)\n- Risiken / Abhängigkeiten\n- Empfehlung für den nächsten Kontakt"
  },

  /* ---------- DATEN-ANALYSE (Microsoft Agent statt Copilot-Chat) ---------- */
  {
    id: "pipeline-analyse",
    category: "analyse",
    categoryLabel: "Daten-Analyse",
    target: "agent",
    title: "Pipeline-Analyse (Agent)",
    description: "Strukturierte Analyse der Sales-Pipeline — ausgeführt über einen Microsoft Data-Agent statt Copilot-Chat.",
    prompt: "Analysiere meine aktuelle Sales-Pipeline (Quelle: Microsoft Dynamics 365).\n\nAuswertungen:\n- Aggregierter Pipeline-Wert je Stage und je Vertriebsregion\n- Top-10 Deals nach Volumen inkl. Close-Date-Risiko\n- Conversion Rates pro Stage vs. 4-Quartals-Durchschnitt\n- Deals ohne Aktivität in den letzten 14 Tagen\n- Empfohlene Schwerpunkt-Accounts für die nächsten 2 Wochen\n\nFormat: Executive Summary + Tabelle + 3 konkrete Handlungsempfehlungen."
  },
  {
    id: "forecast-analyse",
    category: "analyse",
    categoryLabel: "Daten-Analyse",
    target: "agent",
    title: "Umsatz-Forecast (Agent)",
    description: "Forecast-Analyse für das laufende Quartal auf Basis aktueller Pipeline-Daten.",
    prompt: "Erstelle einen Umsatz-Forecast für das laufende Quartal auf Basis der aktuellen Pipeline-Daten.\n\nGewünscht:\n- Commit / Best Case / Upside Klassifizierung\n- Gap-Analyse zum Quartalsziel inkl. benötigter Win-Rate\n- Top-5 Deals mit dem größten Forecast-Risiko\n- Empfohlene Management-Aktionen zur Schließung der Lücke\n\nQuelle: CRM + ERP. Ausgabe in Tabellenform + Management-Kommentar."
  },
  {
    id: "kundensegmentierung",
    category: "analyse",
    categoryLabel: "Daten-Analyse",
    target: "agent",
    title: "Kunden-Segmentierung (Agent)",
    description: "Datengetriebene Segmentierung des Kundenportfolios nach Wert und Wachstumspotenzial.",
    prompt: "Segmentiere mein Kundenportfolio anhand Jahresumsatz, Deckungsbeitrag und Wachstums-Trend (letzte 3 Jahre).\n\nLiefere:\n- 4 Segmente (Anchor / Grow / Protect / Exit) mit klaren Schwellenwerten\n- Kundenanzahl und Umsatzanteil je Segment\n- Top-10 Kunden mit dem größten Up-/Cross-Sell-Potenzial\n- 3 abgeleitete Handlungsempfehlungen je Segment"
  },

  /* ---------- KUNDEN-/WETTBEWERBER-RESEARCH (Microsoft Researcher) ---------- */
  {
    id: "kunden-tiefenanalyse",
    category: "research",
    categoryLabel: "Kunden-/Wettbewerber-Research",
    target: "researcher",
    title: "Kunden-Tiefenanalyse (Researcher)",
    description: "Tiefenanalyse eines Kunden über den Microsoft Researcher — Strategie, Finanzen, Risiken, Innovationsagenda.",
    prompt: "Erstelle eine Tiefenanalyse zum Unternehmen [KUNDE] unter Nutzung von Microsoft Researcher. Quellen: Geschäftsberichte, offizielle Pressemitteilungen, Kapitalmarktkommunikation, regulatorische Veröffentlichungen.\n\nStruktur:\n1. Strategische Prioritäten der letzten 12 Monate\n2. Finanzielle Lage (Umsatz, EBIT, Verschuldung, Ausblick)\n3. Relevante Großprojekte / Investitionen\n4. Regulatorische und ESG-Themen\n5. Personelle Veränderungen im Top-Management\n6. Innovations- und Digitalagenda\n7. Abgeleitete Einstiegsthemen für unseren Vertrieb\n\nBitte alle Aussagen mit Quellenverweisen belegen."
  },
  {
    id: "wettbewerber-landscape",
    category: "research",
    categoryLabel: "Kunden-/Wettbewerber-Research",
    target: "researcher",
    title: "Wettbewerber-Landscape (Researcher)",
    description: "Marktübersicht und Wettbewerberbewertung — recherchiert über den Microsoft Researcher.",
    prompt: "Nutze Microsoft Researcher, um eine Marktübersicht zu [MARKT/THEMA] zu erstellen.\n\nInhalt:\n- Marktvolumen und CAGR (letzte Schätzungen relevanter Analysten)\n- Top-5 Wettbewerber inkl. Positionierung, USP, Marktanteil (soweit belegbar)\n- Neue Markteintritte und M&A der letzten 24 Monate\n- Regulatorische Trends\n- Chancen und Lücken für uns als Anbieter\n\nBitte pro Kernaussage Quelle angeben und zwischen belegten Fakten und Einschätzungen unterscheiden."
  }
];
