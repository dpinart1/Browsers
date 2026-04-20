// Link configuration for Sales Cockpit.
// NOTE: Replace the placeholder URLs with the productive tenant URLs.

const SALES_LINKS = {
  ai_hub: "https://tuev-sued.sharepoint.com/sites/AIHUB",
  roxtra_ki_policy: "https://roxtra.tuev-sued.com/Roxtra/index.aspx",
  copilot_chat: "https://copilot.cloud.microsoft/",
  m365_copilot: "https://m365.cloud.microsoft/chat",
  copilot_data_agent: "https://copilot.cloud.microsoft/?agent=data-analyst",
  copilot_researcher: "https://copilot.cloud.microsoft/?agent=researcher",
  agent_a: "https://copilot.cloud.microsoft/?agent=sales-playbook",
  agent_b: "https://copilot.cloud.microsoft/?agent=account-insights",
  msd: "https://dynamics.microsoft.com/",
  pse: "https://pse.tuev-sued.com/",
  visual_planner: "https://visualplanner.tuev-sued.com/",
  cbw: "https://cbw.tuev-sued.com/",
  sac: "https://sapanalytics.cloud/",
  sharepoint_customers: "https://tuev-sued.sharepoint.com/sites/SalesTop20",
};

const SYSTEM_TOOLS = [
  { id: "msd",             initial: "D", name: "Microsoft Dynamics 365",       status: "PRODUKTIV",  statusClass: "",     url: SALES_LINKS.msd },
  { id: "pse",             initial: "P", name: "PSE 2.0 &mdash; Sales Engine",  status: "PRODUKTIV",  statusClass: "",     url: SALES_LINKS.pse },
  { id: "visual-planner",  initial: "V", name: "Visual Planner",                status: "PLANNING",   statusClass: "info", url: SALES_LINKS.visual_planner },
  { id: "cbw",             initial: "C", name: "CBW &mdash; Business Warehouse",status: "REPORTING",  statusClass: "info", url: SALES_LINKS.cbw },
  { id: "sac",             initial: "S", name: "SAP Analytics Cloud",           status: "ANALYTICS",  statusClass: "info", url: SALES_LINKS.sac },
];

const ANALYTICS_TOOLS = [
  { id: "pipeline",        initial: "$", name: "Pipeline &amp; Forecast",       status: "MSD DASHBOARD", statusClass: "info", url: SALES_LINKS.msd + "main.aspx?pagetype=dashboard" },
  { id: "reporting-hub",   initial: "R", name: "Reporting Hub",                  status: "SAC",           statusClass: "info", url: SALES_LINKS.sac },
];

const AI_TOOLS = [
  { id: "m365",           initial: "M", name: "Microsoft 365 Copilot",       status: "FREIGEGEBEN",       statusClass: "",    url: SALES_LINKS.m365_copilot },
  { id: "copilot-web",    initial: "C", name: "Microsoft Copilot Chat",      status: "FREIGEGEBEN",       statusClass: "",    url: SALES_LINKS.copilot_chat },
  { id: "data-agent",     initial: "D", name: "Microsoft Data Agent",        status: "DATENANALYSE",      statusClass: "info",url: SALES_LINKS.copilot_data_agent },
  { id: "researcher",     initial: "R", name: "Microsoft Researcher",        status: "DEEP RESEARCH",     statusClass: "info",url: SALES_LINKS.copilot_researcher },
  { id: "agent-a",        initial: "A", name: "Agent A &mdash; Sales Playbook",  status: "DEDIZIERT",         statusClass: "info",url: SALES_LINKS.agent_a },
  { id: "agent-b",        initial: "B", name: "Agent B &mdash; Account Insights",status: "DEDIZIERT",         statusClass: "info",url: SALES_LINKS.agent_b },
];

const KNOWLEDGE_TOOLS = [
  { id: "ai-policy",      initial: "K", name: "KI-Richtlinie (RoXtra)",      status: "GOVERNANCE",  statusClass: "warn", url: SALES_LINKS.roxtra_ki_policy },
  { id: "ai-hub",         initial: "H", name: "PS AI HUB",                   status: "WISSEN",      statusClass: "info", url: SALES_LINKS.ai_hub },
];

const SALES_FLOWS = [
  {
    id: "go-forward",
    icon: "GF",
    title: "Go Forward Sales",
    description: "Strategischer Deal-Eskalations-Flow zur Aktivierung zentraler Sales-Automation und Stakeholder-Alignment.",
    action: { label: "E-Mail senden", type: "mailto", to: "automation_ps@enterprise.com", subject: "#Go Forward Sales#" }
  },
  {
    id: "lost-deal",
    icon: "LA",
    title: "Lost-Deal-Analyse",
    description: "Automatisierte Nachbearbeitung verlorener Opportunities zur Root-Cause-Ableitung und Pipeline-Bereinigung.",
    action: { label: "E-Mail senden", type: "mailto", to: "automation_ps@enterprise.com", subject: "#Lost Deal Analyse#" }
  },
  {
    id: "win-loss",
    icon: "WL",
    title: "Win/Loss Review",
    description: "Strukturierte Review-Anforderung mit Executive-Summary fuer strategische Sales-Entscheidungen.",
    action: { label: "E-Mail senden", type: "mailto", to: "automation_ps@enterprise.com", subject: "#Win Loss Review#" }
  },
  {
    id: "new-opportunity",
    icon: "NO",
    title: "Neue Opportunity erfassen",
    description: "Schnellerfassung einer qualifizierten Sales-Opportunity mit Routing an den Sales-Support.",
    action: { label: "E-Mail senden", type: "mailto", to: "automation_ps@enterprise.com", subject: "#Neue Opportunity#" }
  },
  {
    id: "pricing-request",
    icon: "PR",
    title: "Pricing-Freigabe anfordern",
    description: "Formale Anforderung einer Preis- oder Rabatt-Freigabe mit automatisiertem Genehmigungs-Workflow.",
    action: { label: "E-Mail senden", type: "mailto", to: "automation_ps@enterprise.com", subject: "#Pricing Freigabe#" }
  },
  {
    id: "sales-enablement",
    icon: "SE",
    title: "Sales Enablement &mdash; Schulung anfordern",
    description: "Buchung von Trainings, Coachings oder Produkt-Deep-Dives ueber das Sales-Enablement-Team.",
    action: { label: "E-Mail senden", type: "mailto", to: "automation_ps@enterprise.com", subject: "#Sales Enablement#" }
  },
];
