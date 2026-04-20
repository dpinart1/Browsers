/* =====================================================
   TOP-20 KUNDEN — Strategische Account-Liste
   Grobinformationen werden aus MSD bzw. SharePoint gezogen.
   ===================================================== */

const TOP_CUSTOMERS = [
  { rank: 1,  name: "Siemens AG",                 sector: "Industrial / Technology",   region: "DACH",   segment: "Anchor", arr: "EUR 18.4 Mio.", growth: "+7.2%", owner: "D. Plum",     msdId: "ACC-0001" },
  { rank: 2,  name: "BMW Group",                  sector: "Automotive",                region: "DACH",   segment: "Anchor", arr: "EUR 15.1 Mio.", growth: "+4.1%", owner: "S. Meier",    msdId: "ACC-0002" },
  { rank: 3,  name: "Volkswagen AG",              sector: "Automotive",                region: "DACH",   segment: "Anchor", arr: "EUR 14.6 Mio.", growth: "+2.0%", owner: "M. Huber",    msdId: "ACC-0003" },
  { rank: 4,  name: "Mercedes-Benz Group AG",     sector: "Automotive",                region: "DACH",   segment: "Anchor", arr: "EUR 12.9 Mio.", growth: "+3.4%", owner: "T. Becker",   msdId: "ACC-0004" },
  { rank: 5,  name: "BASF SE",                    sector: "Chemicals",                 region: "DACH",   segment: "Grow",   arr: "EUR 11.3 Mio.", growth: "+6.8%", owner: "A. Schmidt",  msdId: "ACC-0005" },
  { rank: 6,  name: "Bayer AG",                   sector: "Life Sciences / Chemicals", region: "DACH",   segment: "Grow",   arr: "EUR 10.7 Mio.", growth: "+5.9%", owner: "J. Weber",    msdId: "ACC-0006" },
  { rank: 7,  name: "Bosch Group",                sector: "Industrial / Mobility",     region: "DACH",   segment: "Anchor", arr: "EUR 10.2 Mio.", growth: "+3.1%", owner: "R. Fischer",  msdId: "ACC-0007" },
  { rank: 8,  name: "Allianz SE",                 sector: "Financial Services",        region: "DACH",   segment: "Grow",   arr: "EUR  9.4 Mio.", growth: "+8.3%", owner: "L. Koch",     msdId: "ACC-0008" },
  { rank: 9,  name: "SAP SE",                     sector: "Software / Technology",     region: "DACH",   segment: "Grow",   arr: "EUR  9.1 Mio.", growth: "+9.5%", owner: "D. Plum",     msdId: "ACC-0009" },
  { rank: 10, name: "Deutsche Telekom AG",        sector: "Telecommunications",        region: "DACH",   segment: "Protect",arr: "EUR  8.8 Mio.", growth: "+1.2%", owner: "S. Meier",    msdId: "ACC-0010" },
  { rank: 11, name: "ThyssenKrupp AG",            sector: "Industrial / Steel",        region: "DACH",   segment: "Protect",arr: "EUR  7.6 Mio.", growth: "-0.4%", owner: "M. Huber",    msdId: "ACC-0011" },
  { rank: 12, name: "Airbus SE",                  sector: "Aerospace",                 region: "EU",     segment: "Grow",   arr: "EUR  7.2 Mio.", growth: "+6.0%", owner: "T. Becker",   msdId: "ACC-0012" },
  { rank: 13, name: "Stellantis N.V.",            sector: "Automotive",                region: "EU",     segment: "Grow",   arr: "EUR  6.9 Mio.", growth: "+4.7%", owner: "A. Schmidt",  msdId: "ACC-0013" },
  { rank: 14, name: "Deutsche Bahn AG",           sector: "Transport / Infrastructure",region: "DACH",   segment: "Anchor", arr: "EUR  6.5 Mio.", growth: "+2.3%", owner: "J. Weber",    msdId: "ACC-0014" },
  { rank: 15, name: "E.ON SE",                    sector: "Energy / Utilities",        region: "DACH",   segment: "Grow",   arr: "EUR  6.1 Mio.", growth: "+5.2%", owner: "R. Fischer",  msdId: "ACC-0015" },
  { rank: 16, name: "RWE AG",                     sector: "Energy / Utilities",        region: "DACH",   segment: "Grow",   arr: "EUR  5.8 Mio.", growth: "+7.8%", owner: "L. Koch",     msdId: "ACC-0016" },
  { rank: 17, name: "Continental AG",             sector: "Automotive Supplier",       region: "DACH",   segment: "Protect",arr: "EUR  5.4 Mio.", growth: "+1.1%", owner: "D. Plum",     msdId: "ACC-0017" },
  { rank: 18, name: "Henkel AG & Co. KGaA",       sector: "Consumer Goods",            region: "DACH",   segment: "Grow",   arr: "EUR  5.0 Mio.", growth: "+4.4%", owner: "S. Meier",    msdId: "ACC-0018" },
  { rank: 19, name: "Infineon Technologies AG",   sector: "Semiconductors",            region: "DACH",   segment: "Grow",   arr: "EUR  4.7 Mio.", growth: "+10.1%",owner: "M. Huber",    msdId: "ACC-0019" },
  { rank: 20, name: "Fresenius SE & Co. KGaA",    sector: "Healthcare",                region: "DACH",   segment: "Grow",   arr: "EUR  4.3 Mio.", growth: "+5.6%", owner: "T. Becker",   msdId: "ACC-0020" }
];

// Basis-URLs für Kunden-Grobinfos. Angepasst auf Enterprise-Systeme.
const CUSTOMER_SOURCES = {
  msdBase: "https://tuev-sued.crm.dynamics.com/main.aspx?pagetype=entityrecord&etn=account&id=",
  sharepointBase: "https://tuev-sued.sharepoint.com/sites/AIHUB"
};
