/* Abode OS — data layer. KV-first (the Core spine, /api/data) with an instant
   localStorage fallback + sample data so the hub is fully clickable the moment it deploys,
   before any keys are set. When KV + sign-in are live, it uses the real spine.
   Collections: listings (the deal spine), contacts (CRM), agents (brokerage roster),
   compliance (per-deal doc checklist). Accelerated Experiences, LLC. */
window.RE = (function () {
  var SESS = (new URLSearchParams(location.search).get("sess")) || (function () { try { return localStorage.getItem("hub_sess") || ""; } catch (e) { return ""; } })();
  var STAGES = ["Lead", "Active", "Showing", "Offer", "Under Contract", "Closed"];
  // Bump this when the demo seed changes so cached demo browsers refresh to the new data.
  var SEED_VERSION = "2026-07-16-brokerage-tier";

  var SEED_LISTINGS = [
    { id: "l1", address: "412 Lakeview Dr", city: "Coeur d'Alene, ID", price: 689000, client: "The Harmons", agent: "Priya Shah", side: "Listing", stage: "Active", beds: 4, baths: 3, sqft: 2840, commissionPct: 3, closeDate: "", notes: "Waterfront view; stage the deck." },
    { id: "l2", address: "88 Pine Ridge Ct", city: "Hayden, ID", price: 432000, client: "Dana Cole", agent: "Marcus Bell", side: "Buyer", stage: "Showing", beds: 3, baths: 2, sqft: 1780, commissionPct: 2.5, closeDate: "", notes: "Wants a big yard; 2nd showing Sat." },
    { id: "l3", address: "1720 Sherman Ave", city: "Coeur d'Alene, ID", price: 915000, client: "Rivera Family", agent: "Priya Shah", side: "Listing", stage: "Under Contract", beds: 5, baths: 4, sqft: 3610, commissionPct: 3, closeDate: "2026-08-14", notes: "Inspection cleared; appraisal ordered." },
    { id: "l4", address: "305 Birch St", city: "Post Falls, ID", price: 358000, client: "Sam Ortega", agent: "Elena Ruiz", side: "Listing", stage: "Offer", beds: 3, baths: 2, sqft: 1520, commissionPct: 3, closeDate: "", notes: "Two offers in — reviewing tonight." },
    { id: "l5", address: "44 Meadow Ln", city: "Rathdrum, ID", price: 512000, client: "The Bennetts", agent: "Tyler Nguyen", side: "Buyer", stage: "Lead", beds: 4, baths: 3, sqft: 2210, commissionPct: 2.5, closeDate: "", notes: "Pre-approval pending." },
    { id: "l6", address: "970 Fernan Village", city: "Coeur d'Alene, ID", price: 645000, client: "Yuki Tanaka", agent: "Marcus Bell", side: "Listing", stage: "Closed", beds: 4, baths: 3, sqft: 2530, commissionPct: 3, closeDate: "2026-06-30", notes: "Closed on time. Ask for a review." },
    { id: "l7", address: "210 Lakeshore Dr", city: "Coeur d'Alene, ID", price: 780000, client: "The Okafors", agent: "Priya Shah", side: "Listing", stage: "Closed", beds: 4, baths: 3, sqft: 2960, commissionPct: 3, closeDate: "2026-05-20", notes: "Repeat client." },
    { id: "l8", address: "33 Cedar Ct", city: "Hayden, ID", price: 410000, client: "Grant Whitfield", agent: "Marcus Bell", side: "Buyer", stage: "Closed", beds: 3, baths: 2, sqft: 1690, commissionPct: 2.5, closeDate: "2026-04-11", notes: "VA loan; smooth close." },
    { id: "l9", address: "615 Mullan Ave", city: "Coeur d'Alene, ID", price: 560000, client: "Nadia Brooks", agent: "Elena Ruiz", side: "Listing", stage: "Closed", beds: 3, baths: 2, sqft: 2040, commissionPct: 3, closeDate: "2026-03-30", notes: "Sold above ask." },
    { id: "l10", address: "12 Spokane St", city: "Post Falls, ID", price: 325000, client: "Leo Martins", agent: "Priya Shah", side: "Buyer", stage: "Closed", beds: 2, baths: 2, sqft: 1240, commissionPct: 3, closeDate: "2026-02-15", notes: "First-time buyer; referral source." }
  ];
  var SEED_CONTACTS = [
    { id: "c1", name: "The Harmons", type: "Seller", source: "Referral", phone: "(208) 555-0142", email: "harmons@example.com", notes: "Relocating to Boise in the fall." },
    { id: "c2", name: "Dana Cole", type: "Buyer", source: "Zillow", phone: "(208) 555-0199", email: "dana.c@example.com", notes: "First-time buyer." },
    { id: "c3", name: "Rivera Family", type: "Seller", source: "Past client", phone: "(208) 555-0177", email: "riveras@example.com", notes: "Sold their last two homes with us." },
    { id: "c4", name: "Sam Ortega", type: "Seller", source: "Open house", phone: "(208) 555-0121", email: "sortega@example.com", notes: "" },
    { id: "c5", name: "Yuki Tanaka", type: "Seller", source: "Referral", phone: "(208) 555-0163", email: "yuki.t@example.com", notes: "Closed — nurture for referrals." }
  ];
  // Brokerage roster. splitPct = agent's share of GCI; brokerage keeps the rest until the
  // agent's annual cap is met, then the agent goes to 100%. txnFee = per-closing brokerage fee.
  var SEED_AGENTS = [
    { id: "a1", name: "Priya Shah", email: "priya@abode.example", phone: "(208) 555-0110", license: "SP-42881", licenseState: "ID", licenseExp: "2027-04-30", status: "Active", joinDate: "2023-02-01", splitPct: 80, capAmount: 16000, txnFee: 395, onb: { ica: true, w9: true, license: true, mls: true, eo: true, orientation: true }, notes: "Top producer; lake specialist." },
    { id: "a2", name: "Marcus Bell", email: "marcus@abode.example", phone: "(208) 555-0111", license: "SP-39120", licenseState: "ID", licenseExp: "2026-11-15", status: "Active", joinDate: "2024-06-15", splitPct: 72, capAmount: 18000, txnFee: 395, onb: { ica: true, w9: true, license: true, mls: true, eo: true, orientation: true }, notes: "Buyer-side strong; VA & first-time." },
    { id: "a3", name: "Elena Ruiz", email: "elena@abode.example", phone: "(208) 555-0112", license: "SP-45507", licenseState: "ID", licenseExp: "2026-08-10", status: "Active", joinDate: "2024-11-03", splitPct: 75, capAmount: 16000, txnFee: 395, onb: { ica: true, w9: true, license: true, mls: true, eo: false, orientation: true }, notes: "License renewal due soon; E&O cert pending." },
    { id: "a4", name: "Tyler Nguyen", email: "tyler@abode.example", phone: "(208) 555-0113", license: "PENDING", licenseState: "ID", licenseExp: "", status: "Onboarding", joinDate: "2026-07-01", splitPct: 60, capAmount: 20000, txnFee: 395, onb: { ica: true, w9: true, license: false, mls: false, eo: false, orientation: false }, notes: "New agent — license verification in progress." }
  ];
  // Per-deal document file. Keyed to the listing id. Docs map matches compliance.html DOCS.
  var SEED_COMPLIANCE = [
    { id: "l3", docs: { ica: true, agency: true, psa: true, sellerDisc: true, leadPaint: false, inspection: true, closing: false }, note: "Under contract — awaiting lead-paint disclosure + closing package.", updatedBy: "Broker", updatedAt: "2026-07-14T17:00:00.000Z" },
    { id: "l4", docs: { ica: true, agency: true, psa: true, sellerDisc: false, leadPaint: false, inspection: false, closing: false }, note: "Offer stage — collecting seller disclosures.", updatedBy: "Broker", updatedAt: "2026-07-13T15:30:00.000Z" },
    { id: "l6", docs: { ica: true, agency: true, psa: true, sellerDisc: true, leadPaint: true, inspection: true, closing: true }, note: "Complete.", updatedBy: "Broker", updatedAt: "2026-06-30T22:00:00.000Z" },
    { id: "l7", docs: { ica: true, agency: true, psa: true, sellerDisc: true, leadPaint: true, inspection: true, closing: true }, note: "Complete.", updatedBy: "Broker", updatedAt: "2026-05-20T22:00:00.000Z" },
    { id: "l8", docs: { ica: true, agency: true, psa: true, sellerDisc: true, leadPaint: false, inspection: true, closing: true }, note: "Closed file — lead-paint disclosure still missing; follow up for the file.", updatedBy: "Broker", updatedAt: "2026-04-11T22:00:00.000Z" },
    { id: "l9", docs: { ica: true, agency: true, psa: true, sellerDisc: true, leadPaint: true, inspection: true, closing: true }, note: "Complete.", updatedBy: "Broker", updatedAt: "2026-03-30T22:00:00.000Z" },
    { id: "l10", docs: { ica: true, agency: true, psa: true, sellerDisc: true, leadPaint: true, inspection: true, closing: true }, note: "Complete.", updatedBy: "Broker", updatedAt: "2026-02-15T22:00:00.000Z" }
  ];

  var SEEDS = { listings: SEED_LISTINGS, contacts: SEED_CONTACTS, agents: SEED_AGENTS, compliance: SEED_COMPLIANCE };

  function lkey(c) { return "re:" + c; }
  function seedIfEmpty() {
    try {
      // If the demo seed version changed, refresh ALL demo collections to the new sample data
      // (only affects the keyless localStorage demo — when KV is live, server data wins).
      if (localStorage.getItem("re:seed_version") !== SEED_VERSION) {
        Object.keys(SEEDS).forEach(function (c) { localStorage.setItem(lkey(c), JSON.stringify(SEEDS[c])); });
        localStorage.setItem("re:seed_version", SEED_VERSION);
        return;
      }
      Object.keys(SEEDS).forEach(function (c) { if (!localStorage.getItem(lkey(c))) localStorage.setItem(lkey(c), JSON.stringify(SEEDS[c])); });
    } catch (e) {}
  }
  function lget(c) { try { return JSON.parse(localStorage.getItem(lkey(c)) || "[]"); } catch (e) { return []; } }
  function lset(c, a) { try { localStorage.setItem(lkey(c), JSON.stringify(a)); } catch (e) {} }

  async function api(action, body) {
    return fetch("/api/data", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.assign({ action: action, sess: SESS }, body)) }).then(function (r) { return r.json(); });
  }
  async function list(c) {
    try { var j = await api("list", { collection: c }); if (j && j.ok) { lset(c, j.records); return j.records; } } catch (e) {}
    seedIfEmpty(); return lget(c);
  }
  async function save(c, rec) {
    try { var j = await api("save", { collection: c, record: rec }); if (j && j.ok) { return j; } } catch (e) {}
    var a = lget(c), now = new Date().toISOString();
    if (!rec.id) { rec.id = "r" + Date.now().toString(36); rec.createdAt = now; rec.updatedAt = now; a.push(rec); }
    else { var i = a.findIndex(function (x) { return x.id === rec.id; }); rec.updatedAt = now; if (i >= 0) a[i] = Object.assign({}, a[i], rec); else a.push(rec); }
    lset(c, a); return { ok: true, id: rec.id, local: true };
  }
  async function del(c, id) {
    try { var j = await api("delete", { collection: c, id: id }); if (j && j.ok) return j; } catch (e) {}
    lset(c, lget(c).filter(function (x) { return x.id !== id; })); return { ok: true, local: true };
  }
  return { list: list, save: save, del: del, STAGES: STAGES, SESS: SESS };
})();
