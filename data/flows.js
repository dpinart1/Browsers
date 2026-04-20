/* =====================================================
   SALES FLOWS — Automatisierte Prozesse via strukturierter Mail
   Empfänger: automation_ps@enterprise.com
   Subject steuert den Flow-Typ (Rautenzeichen als Delimiter).
   ===================================================== */

const AUTOMATION_EMAIL = "automation_ps@enterprise.com";

const SALES_FLOWS = [
  {
    id: "go-forward-sales",
    code: "GF",
    title: "Go Forward Sales",
    description: "Startet den Go-Forward-Sales-Flow zur Aktivierung strategischer Wachstums-Accounts.",
    subject: "#Go Forward Sales#",
    body: "Bitte den Go-Forward-Sales-Flow für den folgenden Account starten:\n\nAccount: \nRegion: \nPriorität: \nZielzeitraum: \n\nHinweis: Keine personenbezogenen oder vertraulichen Daten im Freitext mitsenden."
  },
  {
    id: "deal-review",
    code: "DR",
    title: "Deal Review anfordern",
    description: "Fordert ein strukturiertes Deal-Review durch das Sales Operations Team an.",
    subject: "#Deal Review#",
    body: "Bitte ein Deal-Review für folgenden Deal einplanen:\n\nDeal-Name: \nVolumen: \nStage: \nCloseDate: \nOffene Fragen: "
  },
  {
    id: "pricing-freigabe",
    code: "PF",
    title: "Pricing-Freigabe",
    description: "Löst eine Preisfreigabe-Anfrage für nicht-standardisierte Konditionen aus.",
    subject: "#Pricing Approval#",
    body: "Preisfreigabe-Anfrage:\n\nKunde: \nLeistung: \nVolumen: \nStandardpreis: \nAngebotspreis: \nBegründung: "
  },
  {
    id: "account-onboarding",
    code: "AO",
    title: "Account Onboarding",
    description: "Aktiviert den Onboarding-Prozess für einen neu gewonnenen Account (CRM, Billing, Delivery).",
    subject: "#Account Onboarding#",
    body: "Onboarding für neuen Account bitte starten:\n\nAccount: \nVertragsstart: \nVerantwortlicher Sales: \nProduktumfang: "
  },
  {
    id: "nda-request",
    code: "ND",
    title: "NDA / Vertraulichkeitsvereinbarung",
    description: "Löst die Erstellung einer Vertraulichkeitsvereinbarung durch Legal aus.",
    subject: "#NDA Request#",
    body: "NDA-Anforderung:\n\nKunde: \nAnsprechpartner (Rolle): \nGeltungsbereich: \nLaufzeit: "
  },
  {
    id: "customer-feedback",
    code: "CF",
    title: "Kunden-Feedback (NPS) anfordern",
    description: "Startet eine automatisierte NPS-Befragung für einen abgeschlossenen Auftrag.",
    subject: "#NPS Survey#",
    body: "NPS-Befragung bitte auslösen:\n\nKunde: \nProjekt: \nAbschlussdatum: \nAnsprechpartner: "
  }
];
