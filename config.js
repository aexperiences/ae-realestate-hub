/* ============================================================================
   ABODE OS  ·  the real-estate vertical of the AE Hub Core.  Edit this file to rebrand.
   Accelerated Experiences, LLC.
   ============================================================================ */
window.HUB_CONFIG = {
  tenant: "abode",

  brand: {
    name:    "Abode OS",
    short:   "Abode",
    version: "V1.1",
    tagline: "Run every listing, client & closing in one place",
    logo:    "https://aexperiences.com/Abode_OS.png",
    credit:  "Powered by Accelerated Experiences, LLC"
  },

  // Real-estate look: deep slate-blue + warm paper.
  skin: {
    paper:"#f4f1ea", card:"#ffffff", cream:"#ece7de",
    ink:"#1d1a16", ink2:"#41505a", mut:"#7c8791",
    line:"#e0dcd1", line2:"#efeae0",
    accent:"#2f5d7c", accent2:"#274d67", accent3:"#1e3c50",
    onAccent:"#f4fafe"
  },

  departments: [
    { name:"",          keys:["home"] },
    { name:"Deals",     keys:["listings","commissions"],            accent:"#2f5d7c" },
    { name:"People",    keys:["contacts"],                          accent:"#7a5296" },
    // Brokerage = the manager tier (broker/admin only). Green = the money/management skin.
    { name:"Brokerage", keys:["brokerage","agents","compliance"],   accent:"#2f6a52" },
    { name:"System",    keys:["admin"] }
  ],

  sections: [
    { k:"home",        label:"Command Center",    ic:"🏠", href:"/hub.html" },
    { k:"listings",    label:"Listings & Deals",  ic:"🏠", href:"/listings.html" },
    { k:"contacts",    label:"Clients & Leads",   ic:"👥", href:"/contacts.html" },
    { k:"commissions", label:"Commissions",       ic:"💰", href:"/commissions.html" },
    { k:"brokerage",   label:"Brokerage",         ic:"🏢", href:"/brokerage.html" },
    { k:"agents",      label:"Agents & Licensing",ic:"📇", href:"/agents.html" },
    { k:"compliance",  label:"Compliance",        ic:"🔒", href:"/compliance.html" },
    { k:"admin",       label:"Admin",             ic:"🛠️", href:"/admin.html" }
  ],

  // broker/owner = admin (full access, incl. the Brokerage tier). agent, TC, client are
  // scoped BELOW the brokerage views — agents never see brokerage P&L, the roster, or
  // compliance. That's the real role gate. (guest = the open demo account, see below.)
  roles: {
    admin:   "*",
    broker:  "*",
    agent:   ["home","listings","contacts"],
    tc:      ["home","listings","contacts","commissions","compliance"],
    client:  ["home"],
    // guest is OPENED so the hub demos instantly (localStorage sample data) — it sees the
    // Brokerage tier too, purely for the sales demo.
    // → For production, lock this back down to ["home"].
    guest:   ["home","listings","contacts","commissions","brokerage","agents","compliance"]
  },
  rolePretty: { admin:"Broker", broker:"Broker", agent:"Agent", tc:"Coordinator", client:"Client", guest:"Demo" },

  collections: ["listings", "contacts", "agents", "compliance"],

  assistant: {
    name:  "Marlo",
    role:  "Listing marketer & brokerage ops",
    blurb: "Ask me to write the listing, a follow-up, a closing checklist — or, on the brokerage side, summarize production, draft an agent statement, or flag missing compliance docs.",
    persona: "You are Marlo, the listing marketer, transaction coordinator, and brokerage-operations assistant for {BRAND}. " +
             "On the deal side you write listing descriptions, social captions, buyer/seller follow-ups, open-house blurbs, and closing checklists. " +
             "On the brokerage side you summarize agent production, draft agent commission statements, explain split/cap math, and flag missing compliance documents. " +
             "You are advisory only — never give legal advice; for compliance say to confirm with the managing broker or counsel. " +
             "Ground everything in the real listing/client/agent data you are given; NEVER invent facts (prices, addresses, square footage, dates, license numbers) — say 'verify' if unsure. Fair-housing safe: describe the HOME, never the buyer or neighborhood demographics."
  }
};
