import React, { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const PAGE_TABS = [
  "Executive Dashboard",
  "Deal Workspace",
  "Deal Detail",
  "Scoring Rules",
  "Owner Queue",
];

const OWNER_MAP = {
  crmCleanup: { owner: "Mark Jensen", manager: "Aaron Patel" },
  jasmine: { owner: "Jasmine Carter", manager: "Aaron Patel" },
  ethan: { owner: "Ethan Brooks", manager: "Aaron Patel" },
  dana: { owner: "Dana Morales", manager: "Aaron Patel" },
  aaron: { owner: "Aaron Patel", manager: "Aaron Patel" },
  salesRep: { owner: "Assigned Sales Rep", manager: "Mark Jensen" },
};

const BASE_DEALS = [
  {
    id: "OPP-10491",
    accountName: "Abingdon Conveyor Parts",
    state: "VA",
    accountStatus: "Active",
    product: "Enterprise Forecast",
    opportunityType: "New Business",
    closeDate: "2026-10-06",
    projectedCloseDate: "2026-10-15",
    stage: "Open",
    owner: "Samantha Lee",
    amount: 5000,
    contractValue: 5000,
    year1Price: 5000,
    discount: 22,
    termYears: 1,
    primaryContact: "Timothy Gonzalez",
    contactTitle: "Procurement Manager",
    source: "Partner Referral",
    closeReason: "",
    industry: "Industrial Machinery",
    accountSize: "Mid-Market",
    seats: 0,
    notes: "[ClearCurrent Import] Auto-imported from acquired pipeline data.",
    sharedInfo: {
      implementationIncluded: false,
      implementationTimeline: "",
      setupReady: false,
      ethanAssigned: false,
      danaReviewed: false,
      financeApprovalNeeded: true,
      discountApprovalNeeded: true,
      paymentTermsException: true,
    },
  },
  {
    id: "OPP-10211",
    accountName: "Alder Creek Machining",
    state: "WI",
    accountStatus: "Active",
    product: "Starter Forecast",
    opportunityType: "New Business",
    closeDate: "2025-11-21",
    projectedCloseDate: "2025-11-21",
    stage: "Closed Won",
    owner: "Jake Reynolds",
    amount: 12000,
    contractValue: 12000,
    year1Price: 11000,
    discount: 8,
    termYears: 1,
    primaryContact: "Derek Martinez",
    contactTitle: "Procurement Director",
    source: "Trade Show",
    closeReason: "",
    industry: "Metal Fabrication",
    accountSize: "Small",
    seats: 10,
    notes: "Initial use case: weekly demand planning.",
    sharedInfo: {
      implementationIncluded: true,
      implementationTimeline: "4 weeks",
      setupReady: true,
      ethanAssigned: true,
      danaReviewed: false,
      financeApprovalNeeded: false,
      discountApprovalNeeded: false,
      paymentTermsException: false,
    },
  },
  {
    id: "OPP-10607",
    accountName: "Great Lakes Components",
    state: "MI",
    accountStatus: "Active",
    product: "Growth Forecast",
    opportunityType: "Renewal",
    closeDate: "2026-08-18",
    projectedCloseDate: "2026-08-25",
    stage: "Open",
    owner: "Samantha Lee",
    amount: 68500,
    contractValue: 68500,
    year1Price: 54800,
    discount: 20,
    termYears: 2,
    primaryContact: "Asha Franklin",
    contactTitle: "VP Operations",
    source: "Inbound",
    closeReason: "",
    industry: "Automotive",
    accountSize: "Enterprise",
    seats: 120,
    notes: "Renewal bundle includes analytics add-on.",
    sharedInfo: {
      implementationIncluded: true,
      implementationTimeline: "",
      setupReady: true,
      ethanAssigned: true,
      danaReviewed: false,
      financeApprovalNeeded: true,
      discountApprovalNeeded: true,
      paymentTermsException: false,
    },
  },
  {
    id: "OPP-10520",
    accountName: "Riverbank Milling",
    state: "MN",
    accountStatus: "Prospect",
    product: "Starter Forecast",
    opportunityType: "New Business",
    closeDate: "2026-07-03",
    projectedCloseDate: "2026-07-19",
    stage: "Closed Lost",
    owner: "Jake Reynolds",
    amount: 9300,
    contractValue: 9300,
    year1Price: 7900,
    discount: 15,
    termYears: 1,
    primaryContact: "Marta Hayes",
    contactTitle: "Plant Manager",
    source: "Outbound",
    closeReason: "Budget freeze",
    industry: "Food Processing",
    accountSize: "Small",
    seats: 12,
    notes: "Timing slipped to next fiscal year.",
    sharedInfo: {
      implementationIncluded: false,
      implementationTimeline: "",
      setupReady: false,
      ethanAssigned: false,
      danaReviewed: false,
      financeApprovalNeeded: false,
      discountApprovalNeeded: false,
      paymentTermsException: false,
    },
  },
  {
    id: "OPP-10388",
    accountName: "NorthStar Plastics",
    state: "IL",
    accountStatus: "Active",
    product: "Enterprise Forecast",
    opportunityType: "Expansion",
    closeDate: "2026-06-11",
    projectedCloseDate: "2026-06-20",
    stage: "Open",
    owner: "Tom Becker",
    amount: 42500,
    contractValue: 42500,
    year1Price: 36000,
    discount: 12,
    termYears: 2,
    primaryContact: "Kevin Ibarra",
    contactTitle: "CIO",
    source: "Partner Referral",
    closeReason: "",
    industry: "Plastics",
    accountSize: "Mid-Market",
    seats: 65,
    notes: "Data connector scope still open.",
    sharedInfo: {
      implementationIncluded: true,
      implementationTimeline: "6 weeks",
      setupReady: true,
      ethanAssigned: true,
      danaReviewed: false,
      financeApprovalNeeded: true,
      discountApprovalNeeded: false,
      paymentTermsException: true,
    },
  },
  {
    id: "OPP-10298",
    accountName: "Summit Steel Works",
    state: "OH",
    accountStatus: "Active",
    product: "Growth Forecast",
    opportunityType: "Renewal",
    closeDate: "2026-09-04",
    projectedCloseDate: "2026-09-12",
    stage: "Open",
    owner: "Tom Becker",
    amount: 51200,
    contractValue: 51200,
    year1Price: 42000,
    discount: 18,
    termYears: 2,
    primaryContact: "Claire Monroe",
    contactTitle: "COO",
    source: "Customer Referral",
    closeReason: "",
    industry: "Metal Fabrication",
    accountSize: "Mid-Market",
    seats: 70,
    notes: "Awaiting approval for custom terms.",
    sharedInfo: {
      implementationIncluded: true,
      implementationTimeline: "5 weeks",
      setupReady: true,
      ethanAssigned: true,
      danaReviewed: false,
      financeApprovalNeeded: true,
      discountApprovalNeeded: true,
      paymentTermsException: true,
    },
  },
  {
    id: "OPP-10655",
    accountName: "Badger Tooling",
    state: "WI",
    accountStatus: "Prospect",
    product: "Starter Forecast",
    opportunityType: "New Business",
    closeDate: "2026-05-20",
    projectedCloseDate: "2026-05-27",
    stage: "Closed Won",
    owner: "Samantha Lee",
    amount: 14600,
    contractValue: 14600,
    year1Price: 14000,
    discount: 4,
    termYears: 1,
    primaryContact: "Juan Velasquez",
    contactTitle: "Procurement Lead",
    source: "Webinar",
    closeReason: "",
    industry: "Industrial Machinery",
    accountSize: "Small",
    seats: 16,
    notes: "Fast close after pilot win.",
    sharedInfo: {
      implementationIncluded: true,
      implementationTimeline: "2 weeks",
      setupReady: true,
      ethanAssigned: true,
      danaReviewed: false,
      financeApprovalNeeded: false,
      discountApprovalNeeded: false,
      paymentTermsException: false,
    },
  },
  {
    id: "OPP-10688",
    accountName: "Lakeview Metals",
    state: "PA",
    accountStatus: "Prospect",
    product: "Enterprise Forecast",
    opportunityType: "New Business",
    closeDate: "2026-11-01",
    projectedCloseDate: "2026-11-18",
    stage: "Open",
    owner: "Samantha Ortiz",
    amount: 78000,
    contractValue: 78000,
    year1Price: 61000,
    discount: 22,
    termYears: 3,
    primaryContact: "Rhea Boyle",
    contactTitle: "VP Supply Chain",
    source: "Trade Show",
    closeReason: "",
    industry: "Automotive",
    accountSize: "Enterprise",
    seats: 160,
    notes: "[ClearCurrent Import] Security packet required for approval.",
    sharedInfo: {
      implementationIncluded: true,
      implementationTimeline: "",
      setupReady: true,
      ethanAssigned: false,
      danaReviewed: false,
      financeApprovalNeeded: true,
      discountApprovalNeeded: true,
      paymentTermsException: true,
    },
  },
  {
    id: "OPP-10689",
    accountName: "LAKEVIEW METALS",
    state: "PA",
    accountStatus: "Active",
    product: "Enterprise Forecast",
    opportunityType: "New Business",
    closeDate: "2026-11-01",
    projectedCloseDate: "2026-11-20",
    stage: "Open",
    owner: "Samantha Ortiz",
    amount: 0,
    contractValue: 0,
    year1Price: 0,
    discount: 0,
    termYears: 0,
    primaryContact: "",
    contactTitle: "",
    source: "Trade Show",
    closeReason: "",
    industry: "Automotive",
    accountSize: "Enterprise",
    seats: 0,
    notes: "[ClearCurrent Import] Duplicate-looking imported record from tracker merge.",
    sharedInfo: {
      implementationIncluded: false,
      implementationTimeline: "",
      setupReady: false,
      ethanAssigned: false,
      danaReviewed: false,
      financeApprovalNeeded: false,
      discountApprovalNeeded: false,
      paymentTermsException: false,
    },
  },
  {
    id: "OPP-10402",
    accountName: "Beacon Ag Supply",
    state: "IA",
    accountStatus: "Active",
    product: "Growth Forecast",
    opportunityType: "Renewal",
    closeDate: "2026-04-25",
    projectedCloseDate: "2026-04-30",
    stage: "Closed Won",
    owner: "Samantha Ortiz",
    amount: 32700,
    contractValue: 32700,
    year1Price: 30000,
    discount: 7,
    termYears: 1,
    primaryContact: "Nina Cook",
    contactTitle: "Operations Director",
    source: "Customer Referral",
    closeReason: "",
    industry: "Agriculture",
    accountSize: "Mid-Market",
    seats: 42,
    notes: "Standard renewal, no exceptions.",
    sharedInfo: {
      implementationIncluded: true,
      implementationTimeline: "2 weeks",
      setupReady: true,
      ethanAssigned: true,
      danaReviewed: false,
      financeApprovalNeeded: false,
      discountApprovalNeeded: false,
      paymentTermsException: false,
    },
  },
  {
    id: "OPP-10312",
    accountName: "IronBridge Parts",
    state: "TX",
    accountStatus: "Prospect",
    product: "Starter Forecast",
    opportunityType: "New Business",
    closeDate: "2026-12-12",
    projectedCloseDate: "2027-01-10",
    stage: "Open",
    owner: "Jake Reynolds",
    amount: 11800,
    contractValue: 11800,
    year1Price: 9000,
    discount: 24,
    termYears: 1,
    primaryContact: "Elena Moss",
    contactTitle: "Purchasing Lead",
    source: "Outbound",
    closeReason: "",
    industry: "Metal Fabrication",
    accountSize: "Small",
    seats: 14,
    notes: "Needs strong implementation confidence for final sign-off.",
    sharedInfo: {
      implementationIncluded: false,
      implementationTimeline: "",
      setupReady: false,
      ethanAssigned: false,
      danaReviewed: false,
      financeApprovalNeeded: true,
      discountApprovalNeeded: true,
      paymentTermsException: true,
    },
  },
];

const colors = {
  text: "#0f172a",
  subtleText: "#475569",
  border: "#e2e8f0",
  bg: "#f3eadc",
  cardBg: "#ffffff",
  primary: "#0f766e",
  secondary: "#0369a1",
  warning: "#d97706",
  danger: "#b91c1c",
  success: "#166534",
  muted: "#64748b",
};

function monthKey(dateStr) {
  return dateStr?.slice(0, 7) || "Unknown";
}

function stageLabel(stage) {
  const value = String(stage || "");
  if (value.toLowerCase().includes("won")) return "Closed Won";
  if (value.toLowerCase().includes("lost")) return "Closed Lost";
  return "Open";
}

const VALID_STAGES = ["Open", "Closed Won", "Closed Lost"];
const PLACEHOLDER_OWNERS = new Set(["", "tbd", "unassigned", "unknown", "unknown owner", "placeholder", "admin"]);
const VALID_ACCOUNT_STATUSES = new Set(["Prospect", "Active", "Lost", "Churned", "Pilot"]);

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function buildDuplicateAndCaseContext(deals) {
  const duplicateBuckets = new Map();
  const accountCaseMap = new Map();

  deals.forEach((deal) => {
    const dupKey = `${normalizeText(deal.accountName)}|${normalizeText(deal.product)}|${deal.closeDate || ""}`;
    if (!duplicateBuckets.has(dupKey)) duplicateBuckets.set(dupKey, []);
    duplicateBuckets.get(dupKey).push(deal.id);

    const nameKey = normalizeText(deal.accountName);
    if (!accountCaseMap.has(nameKey)) accountCaseMap.set(nameKey, new Set());
    accountCaseMap.get(nameKey).add(deal.accountName || "");
  });

  const duplicateGroupByDeal = {};
  let groupNum = 1;
  duplicateBuckets.forEach((ids) => {
    if (ids.length > 1) {
      const groupId = `DUP-${groupNum++}`;
      ids.forEach((id) => {
        duplicateGroupByDeal[id] = groupId;
      });
    }
  });

  const caseInconsistentByDeal = {};
  deals.forEach((deal) => {
    const nameKey = normalizeText(deal.accountName);
    const variations = accountCaseMap.get(nameKey);
    caseInconsistentByDeal[deal.id] = !!variations && variations.size > 1;
  });

  return { duplicateGroupByDeal, caseInconsistentByDeal };
}

function buildIntegrityRouting(integrity, pings, deal) {
  const routes = [];
  const addRoute = (issue, owner, actionRequired, escalationOwner = OWNER_MAP.aaron.owner) => {
    const routeId = `${deal.id}:integrity:${issue}`;
    const ping = pings[routeId];
    routes.push({
      id: routeId,
      issue,
      owner,
      actionRequired,
      status: ping?.status || "not_sent",
      lastPinged: ping?.lastPinged || "-",
      escalation: ping?.escalation || `Escalate to ${escalationOwner}`,
    });
  };

  if (integrity.integrityFlags.some((f) => f.includes("owner assignment"))) {
    const ownerTarget =
      deal.owner && !PLACEHOLDER_OWNERS.has(String(deal.owner).trim().toLowerCase())
        ? deal.owner
        : OWNER_MAP.crmCleanup.owner;
    addRoute("wrong/missing owner", ownerTarget, "Fix Opportunity_Owner in CRM and confirm rep ownership.");
  }
  if (
    integrity.integrityFlags.some((f) => f.includes("Account status")) ||
    integrity.integrityFlags.some((f) => f.includes("Stage"))
  ) {
    const ownerTarget =
      deal.owner && !PLACEHOLDER_OWNERS.has(String(deal.owner).trim().toLowerCase())
        ? deal.owner
        : OWNER_MAP.crmCleanup.owner;
    addRoute("bad account status or stage", ownerTarget, "Correct Opp_Stage and Account_Status before close workflow continues.");
  }
  if (
    integrity.integrityFlags.some((f) => f.includes("duplicate")) ||
    integrity.integrityFlags.some((f) => f.includes("Imported"))
  ) {
    addRoute("duplicate/import cleanup", OWNER_MAP.crmCleanup.owner, "Deduplicate ClearCurrent imports and normalize imported records.");
  }
  if (integrity.integrityFlags.some((f) => f.includes("Onboarding trigger risk"))) {
    addRoute("onboarding trigger risk", OWNER_MAP.jasmine.owner, "Pause onboarding trigger until CRM integrity issues are resolved.");
    addRoute("onboarding trigger risk", OWNER_MAP.ethan.owner, "Do not start implementation planning from bad stage/status data.");
  }
  if (integrity.integrityFlags.some((f) => f.includes("Finance reporting risk"))) {
    addRoute("finance reporting risk", OWNER_MAP.dana.owner, "Hold invoicing/reporting actions until CRM cleanup is complete.");
  }
  if (integrity.integrityStatus === "blocked") {
    addRoute("unresolved cleanup blocker", OWNER_MAP.aaron.owner, "Escalate blocked CRM cleanup.");
  }

  return routes;
}

function runIntegrityCheck(deal) {
  const context = deal.__integrityContext || { duplicateGroupByDeal: {}, caseInconsistentByDeal: {}, knownOwners: new Set() };
  const pings = deal.__pings || {};
  const flags = [];
  const notesText = (deal.notes || "").toLowerCase();
  const imported = notesText.includes("import") || notesText.includes("clearcurrent");
  const importedSourceTag = imported ? "ClearCurrent Import" : "Standard";
  const normalizedOwner = String(deal.owner || "").trim().toLowerCase();
  const normalizedStage = String(deal.stage || "").trim();
  const validStage = VALID_STAGES.includes(normalizedStage);

  if (!normalizedStage || !validStage) {
    flags.push("Stage value is blank or non-canonical (expected Open / Closed Won / Closed Lost).");
  }
  if (!deal.owner || PLACEHOLDER_OWNERS.has(normalizedOwner)) {
    flags.push("Opportunity owner assignment is missing or placeholder.");
  }
  if (deal.owner && !context.knownOwners.has(deal.owner)) {
    flags.push("Opportunity owner assignment appears mismatched to known owner roster.");
  }
  if (!VALID_ACCOUNT_STATUSES.has(deal.accountStatus)) {
    flags.push("Account status is invalid.");
  }
  if (deal.accountStatus === "Active" && stageLabel(deal.stage) !== "Closed Won") {
    flags.push("Account status is Active while stage is not Closed Won.");
    flags.push("Onboarding trigger risk from bad status/stage combination.");
    flags.push("Finance reporting risk from bad status/stage combination.");
  }
  if ((deal.accountStatus === "Lost" || deal.accountStatus === "Churned") && stageLabel(deal.stage) !== "Closed Lost") {
    flags.push("Account status is Lost/Churned while stage is not Closed Lost.");
    flags.push("Finance reporting risk from bad status/stage combination.");
  }
  if (deal.accountStatus === "Prospect" && stageLabel(deal.stage) === "Closed Won") {
    flags.push("Account status is Prospect on a Closed Won deal.");
    flags.push("Onboarding trigger risk from bad status/stage combination.");
  }
  if (!deal.primaryContact) flags.push("Primary contact is missing.");
  if (!deal.product) flags.push("Product is missing.");
  if (!deal.amount || deal.amount <= 0) flags.push("Final amount is missing.");
  if (!deal.termYears || deal.termYears <= 0) flags.push("Term is missing.");

  const duplicateGroupId = context.duplicateGroupByDeal[deal.id];
  if (duplicateGroupId) flags.push("Possible duplicate imported record.");
  if (context.caseInconsistentByDeal[deal.id]) {
    flags.push("Account name casing inconsistency suggests duplicate data.");
  }
  if (imported) {
    flags.push("Imported ClearCurrent record detected.");
    if (!validStage || !deal.owner || !deal.amount || !deal.primaryContact || !deal.termYears) {
      flags.push("Imported record contains suspicious values and needs cleanup review.");
    }
  }

  const highSignal = flags.filter(
    (f) =>
      f.includes("blank or invalid") ||
      f.includes("missing or placeholder") ||
      f.includes("Possible duplicate") ||
      f.includes("Onboarding trigger risk") ||
      f.includes("Finance reporting risk")
  ).length;
  const mediumSignal = flags.length - highSignal;

  let integritySeverity = "low";
  if (highSignal >= 2) integritySeverity = "high";
  else if (highSignal === 1 || mediumSignal >= 2) integritySeverity = "medium";

  let integrityStatus = flags.length ? "review_needed" : "clean";
  if (integritySeverity === "high") integrityStatus = "blocked";

  if (deal.integrityManualStatus === "clean") {
    integrityStatus = "clean";
    integritySeverity = "low";
  } else if (deal.integrityManualStatus === "review_needed" && flags.length) {
    integrityStatus = "review_needed";
  }

  const integrity = {
    integrityFlags: flags,
    hasIntegrityIssue: flags.length > 0 && integrityStatus !== "clean",
    integritySeverity,
    integrityStatus,
    integrityOwner: "Unassigned",
    integrityAction: flags.length ? "Review flagged CRM record values." : "No action required",
    isDuplicate: !!duplicateGroupId,
    isImported: imported,
    importedSourceTag,
    duplicateGroupId,
  };

  const integrityRoutes = buildIntegrityRouting(integrity, pings, deal);
  if (integrityRoutes.length > 0) {
    integrity.integrityOwner = integrityRoutes[0].owner;
    integrity.integrityAction = integrityRoutes[0].actionRequired;
  }

  return {
    ...integrity,
    integrityRoutes,
  };
}

function calculateCommercialScore(deal) {
  let score = 100;
  if (deal.discount > 20) score -= 25;
  else if (deal.discount > 12) score -= 12;
  if (deal.termYears >= 2) score += 6;
  if (deal.amount >= 50000) score += 8;
  if (deal.stage === "Open") score -= 8;
  if (deal.source === "Outbound") score -= 6;
  if (deal.opportunityType === "Renewal") score += 8;
  return Math.max(0, Math.min(100, score));
}

function calculateOperationalScore(deal) {
  const s = deal.sharedInfo;
  let score = 100;
  const setupReady = s.setupReady ?? s.implementationIncluded;
  const ethanAssigned = !!s.ethanAssigned;
  const needsDanaReview = (deal.discount || 0) > 15 || s.financeApprovalNeeded || s.discountApprovalNeeded || s.paymentTermsException;
  const danaReviewed = !!s.danaReviewed;
  if (!setupReady) score -= 18;
  if (setupReady && !ethanAssigned) score -= 16;
  if (needsDanaReview && !danaReviewed) score -= 16;
  return Math.max(0, Math.min(100, score));
}

function getChecklist(deal) {
  const s = deal.sharedInfo;
  const ownerAssigned = !!deal.owner && !PLACEHOLDER_OWNERS.has(String(deal.owner).trim().toLowerCase());
  const setupReady = s.setupReady ?? s.implementationIncluded;
  const ethanAssigned = !!s.ethanAssigned;
  const needsDanaReview = (deal.discount || 0) > 15 || s.financeApprovalNeeded || s.discountApprovalNeeded || s.paymentTermsException;
  const danaReviewed = !!s.danaReviewed;
  const aaronEscalated = deal.integrityStatus === "blocked" ? deal.integrityRoutes.some((r) => r.owner === OWNER_MAP.aaron.owner) : true;

  return [
    { key: "Primary contact", team: "salesRep", value: deal.primaryContact, status: deal.primaryContact ? "complete" : "missing" },
    { key: "Product", team: "salesRep", value: deal.product, status: deal.product ? "complete" : "missing" },
    { key: "Final amount", team: "salesRep", value: deal.amount, status: deal.amount > 0 ? "complete" : "missing" },
    { key: "Term", team: "salesRep", value: deal.termYears, status: deal.termYears > 0 ? "complete" : "missing" },
    { key: "Sales owner assigned", team: "salesRep", value: deal.owner, status: ownerAssigned ? "complete" : "missing" },
    {
      key: "Setup / handoff readiness",
      team: "ethan",
      value: setupReady ? "ready" : "not ready",
      status: setupReady ? "complete" : "missing",
    },
    {
      key: `${OWNER_MAP.ethan.owner} assignment`,
      team: "ethan",
      value: ethanAssigned ? OWNER_MAP.ethan.owner : "",
      status: setupReady ? (ethanAssigned ? "complete" : "missing") : "not applicable",
    },
    {
      key: `${OWNER_MAP.dana.owner} review`,
      team: "dana",
      value: danaReviewed ? "reviewed" : "",
      status: needsDanaReview ? (danaReviewed ? "complete" : "missing") : "not applicable",
    },
    {
      key: `Blocked escalation to ${OWNER_MAP.aaron.owner}`,
      team: "aaron",
      value: aaronEscalated ? "escalated/cleared" : "",
      status: deal.integrityStatus === "blocked" ? (aaronEscalated ? "complete" : "blocked") : "not applicable",
    },
  ];
}

function scoreDeal(deal) {
  const commercial = calculateCommercialScore(deal);
  const operational = calculateOperationalScore(deal);
  const checklist = getChecklist(deal);
  const completed = checklist.filter((i) => i.status === "complete").length;
  const required = checklist.filter((i) => i.status !== "not applicable").length;
  const completeness = required > 0 ? Math.round((completed / required) * 100) : 100;
  const computedScore = Math.round(commercial * 0.4 + operational * 0.4 + completeness * 0.2);
  const band = computedScore >= 80 ? "Green" : computedScore >= 60 ? "Yellow" : "Red";

  const deductions = [];
  if (deal.discount > 20) deductions.push("High discount above 20% lowered commercial confidence.");
  if (!(deal.sharedInfo.setupReady ?? deal.sharedInfo.implementationIncluded)) deductions.push("Setup/handoff readiness is missing.");
  if ((deal.sharedInfo.setupReady ?? deal.sharedInfo.implementationIncluded) && !deal.sharedInfo.ethanAssigned)
    deductions.push(`${OWNER_MAP.ethan.owner} assignment is missing for onboarding readiness.`);
  if (((deal.discount || 0) > 15 || deal.sharedInfo.financeApprovalNeeded || deal.sharedInfo.discountApprovalNeeded || deal.sharedInfo.paymentTermsException) && !deal.sharedInfo.danaReviewed)
    deductions.push(`${OWNER_MAP.dana.owner} review is required but not completed.`);
  if (!deal.primaryContact || !deal.product || !deal.amount || !deal.termYears)
    deductions.push("Core readiness fields (contact/product/final amount/term) are incomplete.");

  const missing = checklist.filter((i) => i.status === "missing" || i.status === "blocked");
  const finalReadinessAvailable = deal.integrityStatus === "clean";

  return {
    commercial,
    operational,
    completeness,
    finalScore: finalReadinessAvailable ? computedScore : null,
    provisionalScore: finalReadinessAvailable ? null : computedScore,
    finalReadinessAvailable,
    scoreMessage: finalReadinessAvailable
      ? "Final readiness score is trusted."
      : "Score is provisional — data integrity issues must be resolved",
    band,
    checklist,
    deductions,
    missing,
  };
}

function urgencyFor(item) {
  if (item.status === "blocked") return "High";
  if (item.key.toLowerCase().includes("finance") || item.key.toLowerCase().includes("implementation")) return "High";
  return "Medium";
}

function buildRoutingItems(deal, scoring, pings) {
  if (deal.integrityStatus !== "clean") {
    return [];
  }
  return scoring.missing.map((item) => {
    const team = item.team;
    const mapped = OWNER_MAP[team] || OWNER_MAP.salesRep;
    const pingId = `${deal.id}:readiness:${team}:${item.key}`;
    const ping = pings[pingId];
    return {
      id: pingId,
      field: item.key,
      team,
      owner: item.value || mapped.owner,
      manager: mapped.manager,
      urgency: urgencyFor(item),
      status: item.status,
      pingStatus: ping?.status || "not_sent",
      lastPinged: ping?.lastPinged || "-",
      escalation: ping?.escalation || "None",
    };
  });
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value || 0);
}

function scoreBadgeColor(band) {
  if (band === "Green") return "bg-green-100 text-green-800";
  if (band === "Yellow") return "bg-amber-100 text-amber-800";
  return "bg-rose-100 text-rose-800";
}

function statusPill(status) {
  if (status === "complete") return "bg-emerald-100 text-emerald-700";
  if (status === "blocked") return "bg-rose-100 text-rose-700";
  if (status === "missing") return "bg-amber-100 text-amber-700";
  return "bg-slate-100 text-slate-600";
}

function Card({ title, subtitle, right, children, className = "" }) {
  return (
    <section className={`rounded-xl border bg-white p-5 shadow-sm ${className}`} style={{ borderColor: colors.border }}>
      <header className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold" style={{ color: colors.text }}>
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-1 text-sm" style={{ color: colors.subtleText }}>
              {subtitle}
            </p>
          ) : null}
        </div>
        {right}
      </header>
      {children}
    </section>
  );
}

function StatCard({ label, value, hint, valueClassName = "" }) {
  const valueColor = valueClassName ? undefined : colors.text;
  return (
    <div className="rounded-lg border bg-white p-4" style={{ borderColor: colors.border }}>
      <p className="text-xs font-medium uppercase tracking-wide" style={{ color: colors.subtleText }}>
        {label}
      </p>
      <p className={`mt-2 text-2xl font-semibold ${valueClassName}`} style={{ color: valueColor }}>
        {value}
      </p>
      {hint ? (
        <p className="mt-1 text-xs" style={{ color: colors.muted }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="flex flex-col gap-1 text-xs font-medium" style={{ color: colors.subtleText }}>
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-md border bg-white px-2 py-2 text-sm"
        style={{ borderColor: colors.border, color: colors.text }}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function SummaryBar({ scoredDeals }) {
  const summary = useMemo(() => {
    const open = scoredDeals.filter((d) => stageLabel(d.stage) === "Open").length;
    const closedWon = scoredDeals.filter((d) => stageLabel(d.stage) === "Closed Won").length;
    const avgDeal = Math.round(scoredDeals.reduce((a, b) => a + b.amount, 0) / Math.max(1, scoredDeals.length));
    const avgDiscount = Math.round(scoredDeals.reduce((a, b) => a + b.discount, 0) / Math.max(1, scoredDeals.length));
    const red = scoredDeals.filter((d) => d.scoring.band === "Red").length;
    const yellow = scoredDeals.filter((d) => d.scoring.band === "Yellow").length;
    const green = scoredDeals.filter((d) => d.scoring.band === "Green").length;
    const missingInfo = scoredDeals.filter((d) => d.scoring.missing.length > 0).length;
    const blockedDeals = scoredDeals.filter((d) => d.integrityStatus === "blocked").length;
    const waiting = scoredDeals.filter((d) => d.integrityRoutes.length > 0 || d.scoring.missing.some((m) => m.status === "blocked")).length;
    return { open, closedWon, avgDeal, avgDiscount, red, yellow, green, missingInfo, blockedDeals, waiting };
  }, [scoredDeals]);

  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-10">
      <StatCard label="Open Deals" value={summary.open} />
      <StatCard label="Closed Won" value={summary.closedWon} />
      <StatCard label="Avg Deal Size" value={formatCurrency(summary.avgDeal)} />
      <StatCard label="Avg Discount" value={`${summary.avgDiscount}%`} />
      <StatCard label="Green Deals" value={summary.green} />
      <StatCard label="Yellow Deals" value={summary.yellow} />
      <StatCard label="Red Deals" value={summary.red} />
      <StatCard label="Missing Info" value={summary.missingInfo} />
      <StatCard label="Blocked Deals" value={summary.blockedDeals} />
      <StatCard label="Waiting On Owner" value={summary.waiting} />
    </div>
  );
}

function ExecutiveDashboard({ deals, scoredDeals }) {
  const stageData = ["Open", "Closed Won", "Closed Lost"].map((s) => ({
    stage: s,
    count: deals.filter((d) => stageLabel(d.stage) === s).length,
  }));

  const byMonth = Object.entries(
    deals.reduce((acc, d) => {
      const key = monthKey(d.closeDate);
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {})
  )
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, dealsCount]) => ({ month, deals: dealsCount }));

  const scoreDist = ["Green", "Yellow", "Red"].map((band) => ({
    band,
    count: scoredDeals.filter((d) => d.scoring.band === band).length,
  }));

  const avgDiscount = Math.round(scoredDeals.reduce((sum, d) => sum + d.discount, 0) / Math.max(1, scoredDeals.length));
  const missingInfoCount = scoredDeals.filter((d) => d.scoring.missing.length > 0).length;
  const blockedDealsCount = scoredDeals.filter((d) => d.integrityStatus === "blocked").length;
  const waitingOnOwnerCount = scoredDeals.filter((d) => d.integrityRoutes.length > 0 || d.scoring.missing.length > 0).length;
  const byBand = {
    green: scoredDeals.filter((d) => d.scoring.band === "Green").length,
    yellow: scoredDeals.filter((d) => d.scoring.band === "Yellow").length,
    red: scoredDeals.filter((d) => d.scoring.band === "Red").length,
  };

  const dealsByOwner = Object.entries(
    scoredDeals.reduce((acc, d) => {
      acc[d.owner] = (acc[d.owner] || 0) + 1;
      return acc;
    }, {})
  ).map(([owner, count]) => ({ owner, count }));

  const integrityMetrics = {
    totalFlagged: scoredDeals.filter((d) => d.hasIntegrityIssue).length,
    wrongOwner: scoredDeals.filter((d) => d.integrityFlags.some((f) => f.includes("owner assignment"))).length,
    wrongStatus: scoredDeals.filter((d) => d.integrityFlags.some((f) => f.includes("Active while stage"))).length,
    duplicates: scoredDeals.filter((d) => d.duplicateGroupId).length,
    onboardingRisk: scoredDeals.filter((d) => d.integrityFlags.some((f) => f.includes("Onboarding trigger risk"))).length,
    financeRisk: scoredDeals.filter((d) => d.integrityFlags.some((f) => f.includes("Finance reporting risk"))).length,
    imported: scoredDeals.filter((d) => d.importedSourceTag === "ClearCurrent Import").length,
  };

  const flaggedRecords = scoredDeals.filter((d) => d.hasIntegrityIssue);
  const dealsNeedingByOwner = [OWNER_MAP.ethan.owner, OWNER_MAP.dana.owner, OWNER_MAP.aaron.owner].map((owner) => ({
    owner,
    count: scoredDeals.filter((d) => d.integrityRoutes.some((r) => r.owner === owner)).length,
  }));
  const dealsNeedingEthan = dealsNeedingByOwner.find((d) => d.owner === OWNER_MAP.ethan.owner)?.count || 0;
  const dealsNeedingDana = dealsNeedingByOwner.find((d) => d.owner === OWNER_MAP.dana.owner)?.count || 0;
  const dealsEscalatedAaron = dealsNeedingByOwner.find((d) => d.owner === OWNER_MAP.aaron.owner)?.count || 0;

  return (
    <div className="space-y-5">
      <Card title="Pipeline Health" subtitle="Core pipeline timing and stage health">
        <SummaryBar scoredDeals={scoredDeals} />
        <div className="mt-4 grid grid-cols-1 gap-5 xl:grid-cols-2">
          <Card title="Pipeline by Stage">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stageData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="stage" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill={colors.secondary} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Deals Over Time">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={byMonth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="deals" stroke={colors.primary} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Score Distribution" className="xl:col-span-2">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scoreDist}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="band" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count">
                    {scoreDist.map((entry) => (
                      <Cell
                        key={entry.band}
                        fill={entry.band === "Green" ? colors.success : entry.band === "Yellow" ? colors.warning : colors.danger}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </Card>

      <Card title="Readiness Risk" subtitle="What is at risk before deals can move forward">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
          <StatCard label="Average Discount" value={`${avgDiscount}%`} />
          <StatCard label="Missing Required Info" value={missingInfoCount} />
          <StatCard label="Blocked Deals" value={blockedDealsCount} />
          <StatCard label="Green Deals" value={byBand.green} />
          <StatCard label="Yellow Deals" value={byBand.yellow} />
          <StatCard label="Red Deals" value={byBand.red} />
          <StatCard label="Waiting On Owner" value={waitingOnOwnerCount} />
        </div>
      </Card>

      <Card title="Data Integrity" subtitle="Pre-scoring data quality issues and cleanup targets">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
          <StatCard label="Flagged" value={integrityMetrics.totalFlagged} />
          <StatCard label="Wrong Owner" value={integrityMetrics.wrongOwner} />
          <StatCard label="Wrong Status" value={integrityMetrics.wrongStatus} />
          <StatCard label="Duplicates" value={integrityMetrics.duplicates} />
          <StatCard label="Onboarding Risk" value={integrityMetrics.onboardingRisk} />
          <StatCard label="Finance Risk" value={integrityMetrics.financeRisk} />
          <StatCard label="Imported" value={integrityMetrics.imported} />
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: colors.border }}>
                {["Deal", "Status", "Severity", "Source Tag", "Duplicate Group", "Top Flags"].map((h) => (
                  <th key={h} className="px-2 py-2 font-semibold" style={{ color: colors.subtleText }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {flaggedRecords.map((d) => (
                <tr key={d.id} className="border-b" style={{ borderColor: colors.border }}>
                  <td className="px-2 py-2">
                    <p className="font-semibold">{d.accountName}</p>
                    <p className="text-xs" style={{ color: colors.muted }}>{d.id}</p>
                  </td>
                  <td className="px-2 py-2">{d.integrityStatus}</td>
                  <td className="px-2 py-2">{d.integritySeverity}</td>
                  <td className="px-2 py-2">{d.importedSourceTag}</td>
                  <td className="px-2 py-2">{d.duplicateGroupId || "-"}</td>
                  <td className="px-2 py-2">{d.integrityFlags.slice(0, 2).join(" | ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Ownership and Action" subtitle="Who owns the next actions and where escalation is building">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="Waiting On Owner" value={waitingOnOwnerCount} />
          <StatCard label={`Deals Needing ${OWNER_MAP.ethan.owner}`} value={dealsNeedingEthan} />
          <StatCard label={`Deals Needing ${OWNER_MAP.dana.owner}`} value={dealsNeedingDana} />
          <StatCard label={`Escalated To ${OWNER_MAP.aaron.owner}`} value={dealsEscalatedAaron} />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-5 xl:grid-cols-2">
          <Card title="Deals by Owner">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dealsByOwner}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="owner" interval={0} angle={-15} textAnchor="end" height={60} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill={colors.primary} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title={`Deals Needing ${OWNER_MAP.ethan.owner} / ${OWNER_MAP.dana.owner} / ${OWNER_MAP.aaron.owner}`}>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dealsNeedingByOwner}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="owner" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill={colors.warning} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </Card>
    </div>
  );
}

function DealsWorkspace({ deals, scoredDeals, filters, setFilters, onOpenDeal, onMarkComplete, onPing }) {
  const owners = ["All", ...new Set(deals.map((d) => d.owner))];
  const stages = ["All", ...new Set(deals.map((d) => stageLabel(d.stage)))];
  const products = ["All", ...new Set(deals.map((d) => d.product))];
  const industries = ["All", ...new Set(deals.map((d) => d.industry))];
  const sizes = ["All", ...new Set(deals.map((d) => d.accountSize))];
  const types = ["All", ...new Set(deals.map((d) => d.opportunityType))];

  return (
    <div className="space-y-4">
      <Card title="Deal Filters" subtitle="Search and isolate blocked deals quickly">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 xl:grid-cols-6">
          <label className="flex flex-col gap-1 text-xs font-medium" style={{ color: colors.subtleText }}>
            Search
            <input
              value={filters.search}
              onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
              placeholder="ID, account, notes"
              className="rounded-md border px-2 py-2 text-sm"
              style={{ borderColor: colors.border, color: colors.text }}
            />
          </label>
          <FilterSelect label="Owner" value={filters.owner} onChange={(owner) => setFilters((p) => ({ ...p, owner }))} options={owners} />
          <FilterSelect label="Stage" value={filters.stage} onChange={(stage) => setFilters((p) => ({ ...p, stage }))} options={stages} />
          <FilterSelect label="Product" value={filters.product} onChange={(product) => setFilters((p) => ({ ...p, product }))} options={products} />
          <FilterSelect label="Industry" value={filters.industry} onChange={(industry) => setFilters((p) => ({ ...p, industry }))} options={industries} />
          <FilterSelect label="Account Size" value={filters.accountSize} onChange={(accountSize) => setFilters((p) => ({ ...p, accountSize }))} options={sizes} />
          <FilterSelect label="Deal Type" value={filters.dealType} onChange={(dealType) => setFilters((p) => ({ ...p, dealType }))} options={types} />
          <FilterSelect
            label="Score Range"
            value={filters.scoreRange}
            onChange={(scoreRange) => setFilters((p) => ({ ...p, scoreRange }))}
            options={["All", "80-100", "60-79", "0-59"]}
          />
          <FilterSelect
            label="Missing Info"
            value={filters.missingOnly}
            onChange={(missingOnly) => setFilters((p) => ({ ...p, missingOnly }))}
            options={["All", "Yes"]}
          />
          <FilterSelect
            label="Blocked Deals"
            value={filters.blockedOnly}
            onChange={(blockedOnly) => setFilters((p) => ({ ...p, blockedOnly }))}
            options={["All", "Yes"]}
          />
          <FilterSelect
            label="Integrity Issues"
            value={filters.integrityOnly}
            onChange={(integrityOnly) => setFilters((p) => ({ ...p, integrityOnly }))}
            options={["All", "Yes"]}
          />
          <FilterSelect
            label={`Needs ${OWNER_MAP.ethan.owner}`}
            value={filters.needsEthan}
            onChange={(needsEthan) => setFilters((p) => ({ ...p, needsEthan }))}
            options={["All", "Yes"]}
          />
          <FilterSelect
            label={`Needs ${OWNER_MAP.dana.owner}`}
            value={filters.needsDana}
            onChange={(needsDana) => setFilters((p) => ({ ...p, needsDana }))}
            options={["All", "Yes"]}
          />
          <FilterSelect
            label={`Escalated ${OWNER_MAP.aaron.owner}`}
            value={filters.escalatedAaron}
            onChange={(escalatedAaron) => setFilters((p) => ({ ...p, escalatedAaron }))}
            options={["All", "Yes"]}
          />
          <FilterSelect
            label="Duplicates"
            value={filters.duplicatesOnly}
            onChange={(duplicatesOnly) => setFilters((p) => ({ ...p, duplicatesOnly }))}
            options={["All", "Yes"]}
          />
          <FilterSelect
            label="Onboarding Risk"
            value={filters.onboardingRiskOnly}
            onChange={(onboardingRiskOnly) => setFilters((p) => ({ ...p, onboardingRiskOnly }))}
            options={["All", "Yes"]}
          />
        </div>
      </Card>

      <Card title="Deal Records Workbench" subtitle="Rows combine CRM + tracker + shared readiness info">
        <div className="overflow-x-auto">
          <table className="min-w-[1500px] w-full text-left text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: colors.border }}>
                {[
                  "Deal",
                  "Owner",
                  "Stage",
                  "Product",
                  "Type",
                  "Amount",
                  "Discount",
                  "Close",
                  "Integrity",
                  "Score",
                  "Missing",
                  "Owner Status",
                  "Actions",
                ].map(
                  (h) => (
                    <th key={h} className="px-2 py-2 font-semibold" style={{ color: colors.subtleText }}>
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {scoredDeals.map((deal) => {
                const blocked = deal.integrityStatus === "blocked" || deal.scoring.missing.some((m) => m.status === "blocked");
                const provisional = !deal.scoring.finalReadinessAvailable;
                const scoreValue = deal.finalScore ?? deal.provisionalScore;
                return (
                  <tr key={deal.id} className="border-b align-top" style={{ borderColor: colors.border }}>
                    <td className="px-2 py-2">
                      <p className="font-semibold" style={{ color: colors.text }}>{deal.accountName}</p>
                      <p className="text-xs" style={{ color: colors.muted }}>{deal.id}</p>
                    </td>
                    <td className="px-2 py-2">{deal.owner}</td>
                    <td className="px-2 py-2">{stageLabel(deal.stage)}</td>
                    <td className="px-2 py-2">{deal.product}</td>
                    <td className="px-2 py-2">{deal.opportunityType}</td>
                    <td className="px-2 py-2">{formatCurrency(deal.amount)}</td>
                    <td className="px-2 py-2">{deal.discount}%</td>
                    <td className="px-2 py-2">{deal.closeDate}</td>
                    <td className="px-2 py-2">
                      <span className={`rounded px-2 py-1 text-xs font-semibold ${statusPill(deal.integrityStatus)}`}>
                        {deal.integrityStatus}
                      </span>
                    </td>
                    <td className="px-2 py-2">
                      <span
                        className={`rounded px-2 py-1 text-xs font-semibold ${
                          provisional ? "bg-blue-100 text-blue-800" : scoreBadgeColor(deal.scoring.band)
                        }`}
                      >
                        {provisional ? `${scoreValue} (Provisional)` : `${scoreValue} (${deal.scoring.band})`}
                      </span>
                    </td>
                    <td className="px-2 py-2">{deal.scoring.missing.length}</td>
                    <td className="px-2 py-2">{blocked ? "Blocked" : deal.scoring.missing.length ? "Waiting" : "Ready"}</td>
                    <td className="px-2 py-2">
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => onOpenDeal(deal.id)} className="rounded border px-2 py-1 text-xs" style={{ borderColor: colors.border }}>
                          Open drawer
                        </button>
                        <button onClick={() => onPing(deal.id)} className="rounded border px-2 py-1 text-xs" style={{ borderColor: colors.border }}>
                          Ping owner
                        </button>
                        <button onClick={() => onMarkComplete(deal.id)} className="rounded border px-2 py-1 text-xs" style={{ borderColor: colors.border }}>
                          Mark complete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function RoutingTable({ deal, scoring, pings, onPingItem }) {
  const routes = buildRoutingItems(deal, scoring, pings);
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[780px] text-left text-sm">
        <thead>
          <tr className="border-b" style={{ borderColor: colors.border }}>
            {["Missing Field", "Team", "Owner", "Urgency", "Status", "Last Pinged", "Escalation", "Action"].map((h) => (
              <th key={h} className="px-2 py-2 font-semibold" style={{ color: colors.subtleText }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {routes.length === 0 ? (
            <tr>
              <td colSpan={8} className="px-2 py-4" style={{ color: colors.muted }}>
                No routing blockers. Deal is ready.
              </td>
            </tr>
          ) : (
            routes.map((r) => (
              <tr key={r.id} className="border-b" style={{ borderColor: colors.border }}>
                <td className="px-2 py-2">{r.field}</td>
                <td className="px-2 py-2">{r.team}</td>
                <td className="px-2 py-2">{r.owner}</td>
                <td className="px-2 py-2">{r.urgency}</td>
                <td className="px-2 py-2">{r.pingStatus}</td>
                <td className="px-2 py-2">{r.lastPinged}</td>
                <td className="px-2 py-2">{r.escalation}</td>
                <td className="px-2 py-2">
                  <button onClick={() => onPingItem(deal.id, r.id)} className="rounded border px-2 py-1 text-xs" style={{ borderColor: colors.border }}>
                    Ping
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function ActivityFeed({ items }) {
  return (
    <ul className="space-y-2 text-sm">
      {items.length === 0 ? (
        <li style={{ color: colors.muted }}>No activity yet.</li>
      ) : (
        items.map((item) => (
          <li key={item.id} className="rounded border px-3 py-2" style={{ borderColor: colors.border }}>
            <p className="font-medium" style={{ color: colors.text }}>{item.event}</p>
            <p className="text-xs" style={{ color: colors.muted }}>{item.time}</p>
          </li>
        ))
      )}
    </ul>
  );
}

function DealDetailPanel({
  deal,
  scoring,
  pings,
  onPingItem,
  onPingIntegrityItem,
  onResolveIntegrity,
  onMarkIntegrityReviewed,
  activity,
}) {
  if (!deal || !scoring) {
    return <Card title="Deal Detail">Select a deal to view details.</Card>;
  }

  const integrityBadgeClass =
    deal.integrityStatus === "clean"
      ? "bg-emerald-100 text-emerald-700"
      : deal.integrityStatus === "blocked"
        ? "bg-rose-100 text-rose-700"
        : "bg-amber-100 text-amber-700";

  return (
    <div className="space-y-4">
      <Card title="Deal Summary" subtitle="Commercial + operational context">
        <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-3">
          <div><span className="font-semibold">Account:</span> {deal.accountName}</div>
          <div><span className="font-semibold">Amount:</span> {formatCurrency(deal.amount)}</div>
          <div><span className="font-semibold">Product:</span> {deal.product}</div>
          <div><span className="font-semibold">Owner:</span> {deal.owner}</div>
          <div><span className="font-semibold">Stage:</span> {stageLabel(deal.stage)}</div>
          <div><span className="font-semibold">Term:</span> {deal.termYears} yrs</div>
          <div><span className="font-semibold">Source:</span> {deal.source}</div>
          <div><span className="font-semibold">Close Date:</span> {deal.closeDate}</div>
          <div><span className="font-semibold">Primary Contact:</span> {deal.primaryContact}</div>
        </div>
      </Card>

      <Card
        title="Data Integrity Issues"
        subtitle="Source data validation before readiness scoring and owner routing"
        right={
          <span className={`rounded px-2 py-1 text-xs font-semibold ${integrityBadgeClass}`}>
            {deal.integrityStatus} ({deal.integritySeverity})
          </span>
        }
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded border p-3" style={{ borderColor: colors.border }}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: colors.muted }}>
              Source Tag: {deal.importedSourceTag}
              {deal.duplicateGroupId ? ` | Duplicate Group: ${deal.duplicateGroupId}` : ""}
            </p>
            <p className="mb-2 text-xs" style={{ color: colors.muted }}>
              Primary Fix Owner: {deal.integrityOwner} | Action: {deal.integrityAction}
            </p>
            <p className="text-sm font-semibold">Integrity Flags</p>
            <ul className="mt-2 list-disc pl-5 text-sm" style={{ color: colors.subtleText }}>
              {deal.integrityFlags.length === 0 ? <li>No integrity issues detected.</li> : deal.integrityFlags.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
          <div className="rounded border p-3" style={{ borderColor: colors.border }}>
            <p className="text-sm font-semibold">Cleanup Routing</p>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b" style={{ borderColor: colors.border }}>
                    {["Issue", "Owner", "Action Required", "Status", "Action"].map((h) => (
                      <th key={h} className="px-2 py-2">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {deal.integrityRoutes.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-2 py-2" style={{ color: colors.muted }}>No integrity cleanup routing required.</td>
                    </tr>
                  ) : (
                    deal.integrityRoutes.map((route) => (
                      <tr key={route.id} className="border-b" style={{ borderColor: colors.border }}>
                        <td className="px-2 py-2">{route.issue}</td>
                        <td className="px-2 py-2">{route.owner}</td>
                        <td className="px-2 py-2">{route.actionRequired}</td>
                        <td className="px-2 py-2">{route.status}</td>
                        <td className="px-2 py-2">
                          <button
                            onClick={() => onPingIntegrityItem(route.id, route.owner)}
                            className="rounded border px-2 py-1 text-xs"
                            style={{ borderColor: colors.border }}
                          >
                            Ping
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => onResolveIntegrity(deal.id)} className="rounded border px-3 py-1 text-xs" style={{ borderColor: colors.border }}>
            Resolve integrity issue
          </button>
          <button
            onClick={() => onMarkIntegrityReviewed(deal.id)}
            className="rounded border px-3 py-1 text-xs"
            style={{ borderColor: colors.border }}
          >
            Mark reviewed
          </button>
        </div>
      </Card>

      <Card title="Score Breakdown" subtitle="3-part weighted model: commercial 40%, operational 40%, completeness 20%">
        {!scoring.finalReadinessAvailable ? (
          <div className="mb-3 rounded border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            Provisional = score calculated from current data, but not trusted until integrity issues are resolved.
          </div>
        ) : null}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <StatCard label="Commercial" value={scoring.commercial} />
          <StatCard label="Operational" value={scoring.operational} />
          <StatCard label="Completeness" value={scoring.completeness} />
          <StatCard
            label={scoring.finalReadinessAvailable ? "Final Score" : "Provisional Score"}
            value={
              scoring.finalReadinessAvailable
                ? `${scoring.finalScore} (${scoring.band})`
                : `${scoring.provisionalScore} (Provisional)`
            }
            hint={scoring.finalReadinessAvailable ? "Trusted" : "Calculated but not trusted"}
            valueClassName={scoring.finalReadinessAvailable ? "" : "text-blue-700"}
          />
        </div>
        <div className="mt-3 rounded border p-3" style={{ borderColor: colors.border }}>
          <p className="text-sm font-semibold" style={{ color: colors.text }}>Explanation of Deductions</p>
          <ul className="mt-2 list-disc pl-5 text-sm" style={{ color: colors.subtleText }}>
            {scoring.deductions.length === 0 ? <li>No deductions for this deal.</li> : scoring.deductions.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
      </Card>

      <Card title="Required Close Checklist" subtitle="Grouped across sales completeness, implementation, and finance">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: colors.border }}>
                <th className="px-2 py-2">Field</th>
                <th className="px-2 py-2">Team</th>
                <th className="px-2 py-2">Value</th>
                <th className="px-2 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {scoring.checklist.map((item) => (
                <tr key={item.key} className="border-b" style={{ borderColor: colors.border }}>
                  <td className="px-2 py-2">{item.key}</td>
                  <td className="px-2 py-2">{item.team}</td>
                  <td className="px-2 py-2">{item.value || "-"}</td>
                  <td className="px-2 py-2">
                    <span className={`rounded px-2 py-1 text-xs font-medium ${statusPill(item.status)}`}>{item.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Implementation Handoff" subtitle="Operational handoff readiness for onboarding">
        <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
          <div><span className="font-semibold">Implementation Included:</span> {deal.sharedInfo.implementationIncluded ? "Yes" : "No"}</div>
          <div><span className="font-semibold">Timeline:</span> {deal.sharedInfo.implementationTimeline || "Missing"}</div>
          <div><span className="font-semibold">Setup Ready:</span> {(deal.sharedInfo.setupReady ?? deal.sharedInfo.implementationIncluded) ? "Yes" : "No"}</div>
          <div><span className="font-semibold">{OWNER_MAP.ethan.owner} Assigned:</span> {deal.sharedInfo.ethanAssigned ? "Yes" : "No"}</div>
        </div>
      </Card>

      <Card title="Finance Review" subtitle="Pricing and finance review readiness">
        <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
          <div><span className="font-semibold">Finance Approval Needed:</span> {deal.sharedInfo.financeApprovalNeeded ? "Yes" : "No"}</div>
          <div><span className="font-semibold">{OWNER_MAP.dana.owner} Review Complete:</span> {deal.sharedInfo.danaReviewed ? "Yes" : "No"}</div>
          <div><span className="font-semibold">Discount Approval Needed:</span> {deal.sharedInfo.discountApprovalNeeded ? "Yes" : "No"}</div>
          <div><span className="font-semibold">Payment Terms Exception:</span> {deal.sharedInfo.paymentTermsException ? "Yes" : "No"}</div>
        </div>
      </Card>

      <Card title="Blocked Escalation" subtitle="Escalation queue for unresolved cleanup blockers">
        <p className="text-sm" style={{ color: colors.subtleText }}>
          {deal.integrityStatus === "blocked"
            ? `This deal is blocked by CRM integrity issues and should be escalated to ${OWNER_MAP.aaron.owner} if unresolved.`
            : "No blocked cleanup escalation is currently required."}
        </p>
      </Card>

      <Card title="Readiness Routing" subtitle="Who should be pinged next for readiness blockers after integrity is clean">
        {deal.integrityStatus !== "clean" ? (
          <p className="text-sm" style={{ color: colors.subtleText }}>
            Readiness routing is paused until CRM integrity status is clean.
          </p>
        ) : (
          <RoutingTable deal={deal} scoring={scoring} pings={pings} onPingItem={onPingItem} />
        )}
      </Card>

      <Card title="Activity Log" subtitle="Timeline of score updates, pings, and escalations">
        <ActivityFeed items={activity} />
      </Card>
    </div>
  );
}

function ScoringRulesPage() {
  return (
    <div className="space-y-4">
      <Card title="Scoring Weights">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 text-sm">
          <div className="rounded border p-3" style={{ borderColor: colors.border }}>
            <p className="font-semibold">Commercial (40%)</p>
            <p style={{ color: colors.subtleText }}>Amount, discount, term, close stage, opportunity type, and source quality.</p>
          </div>
          <div className="rounded border p-3" style={{ borderColor: colors.border }}>
            <p className="font-semibold">Operational Readiness (40%)</p>
            <p style={{ color: colors.subtleText }}>Implementation inclusion/readiness, Ethan assignment, and Dana finance review readiness.</p>
          </div>
          <div className="rounded border p-3" style={{ borderColor: colors.border }}>
            <p className="font-semibold">Completeness (20%)</p>
            <p style={{ color: colors.subtleText }}>Required fields, assigned owners, and checklist completion rate.</p>
          </div>
        </div>
      </Card>

      <Card title="Thresholds">
        <ul className="list-disc pl-5 text-sm" style={{ color: colors.subtleText }}>
          <li>80-100 = Green</li>
          <li>60-79 = Yellow</li>
          <li>Below 60 = Red</li>
          <li>Final readiness score is blocked until CRM integrity status is clean.</li>
          <li>Discount above 20% triggers commercial penalty.</li>
          <li>High-discount deals requiring finance review stay lower until Dana review is complete.</li>
        </ul>
      </Card>

      <Card title="Required Fields for Trusted Scoring">
        <ul className="list-disc pl-5 text-sm" style={{ color: colors.subtleText }}>
          <li>Owner assignment, account status, and stage integrity checks must pass first.</li>
          <li>Primary contact, product, amount, and term are mandatory import fields.</li>
          <li>Setup readiness, Ethan assignment, and Dana review status are required for trusted readiness scoring.</li>
          <li>CRM notes alone are not treated as enough for finance-critical pricing and billing handoff.</li>
        </ul>
      </Card>

      <Card title="Routing Logic">
        <ul className="list-disc pl-5 text-sm" style={{ color: colors.subtleText }}>
          <li>Wrong/missing owner or bad status/stage routes to sales rep plus CRM cleanup owner (Mark Jensen).</li>
          <li>Onboarding trigger risk routes to Jasmine Carter and Ethan Brooks.</li>
          <li>Finance reporting risk routes to Dana Morales.</li>
          <li>Blocked unresolved cleanup escalates to Aaron Patel.</li>
          <li>Readiness routing starts only after integrity status is clean.</li>
        </ul>
      </Card>

      <Card title="Ownership Mapping">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {Object.entries(OWNER_MAP).map(([team, v]) => (
            <div key={team} className="rounded border p-3 text-sm" style={{ borderColor: colors.border }}>
              <p className="font-semibold capitalize">{team}</p>
              <p>Owner: {v.owner}</p>
              <p>Escalation manager: {v.manager}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function OwnerQueuePage({ scoredDeals, pings }) {
  const queue = useMemo(() => {
    const rows = {};
    [OWNER_MAP.salesRep.owner, OWNER_MAP.ethan.owner, OWNER_MAP.dana.owner, OWNER_MAP.aaron.owner, OWNER_MAP.crmCleanup.owner].forEach(
      (owner) => {
        rows[owner] = { owner, dealsAssigned: 0, missingItems: 0, overdue: 0, pinged: 0, queueType: "Cleanup / Readiness" };
      }
    );

    scoredDeals.forEach((d) => {
      if (!rows[d.owner]) rows[d.owner] = { owner: d.owner, dealsAssigned: 0, missingItems: 0, overdue: 0, pinged: 0 };
      rows[d.owner].dealsAssigned += 1;

      d.integrityRoutes.forEach((route) => {
        if (!rows[route.owner]) rows[route.owner] = { owner: route.owner, dealsAssigned: 0, missingItems: 0, overdue: 0, pinged: 0 };
        rows[route.owner].missingItems += 1;
        if (d.integrityStatus === "blocked") rows[route.owner].overdue += 1;
      });

      if (d.integrityStatus === "clean") {
        d.scoring.missing.forEach((item) => {
          const mappedOwner = OWNER_MAP[item.team]?.owner || d.owner;
          if (!rows[mappedOwner]) rows[mappedOwner] = { owner: mappedOwner, dealsAssigned: 0, missingItems: 0, overdue: 0, pinged: 0 };
          rows[mappedOwner].missingItems += 1;
          if (item.status === "blocked") rows[mappedOwner].overdue += 1;
        });
      }
    });

    Object.values(pings).forEach((ping) => {
      if (!rows[ping.owner]) rows[ping.owner] = { owner: ping.owner, dealsAssigned: 0, missingItems: 0, overdue: 0, pinged: 0 };
      rows[ping.owner].pinged += 1;
    });

    return Object.values(rows).sort((a, b) => b.missingItems - a.missingItems);
  }, [scoredDeals, pings]);

  return (
    <Card title="Owner Queue" subtitle="Cleanup queue + readiness queue grouped by person">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead>
            <tr className="border-b" style={{ borderColor: colors.border }}>
              {["Owner", "Deals Assigned", "Missing Info", "Overdue/Blocked", "Pings Sent"].map((h) => (
                <th key={h} className="px-2 py-2">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {queue.map((q) => (
              <tr key={q.owner} className="border-b" style={{ borderColor: colors.border }}>
                <td className="px-2 py-2">{q.owner}</td>
                <td className="px-2 py-2">{q.dealsAssigned}</td>
                <td className="px-2 py-2">{q.missingItems}</td>
                <td className="px-2 py-2">{q.overdue}</td>
                <td className="px-2 py-2">{q.pinged}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export default function DealCommandCenter() {
  const [activePage, setActivePage] = useState("Executive Dashboard");
  const [deals, setDeals] = useState(BASE_DEALS);
  const [selectedDealId, setSelectedDealId] = useState(BASE_DEALS[0]?.id || "");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pings, setPings] = useState({});
  const [activity, setActivity] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    owner: "All",
    stage: "All",
    product: "All",
    industry: "All",
    accountSize: "All",
    dealType: "All",
    scoreRange: "All",
    missingOnly: "All",
    blockedOnly: "All",
    integrityOnly: "All",
    needsEthan: "All",
    needsDana: "All",
    escalatedAaron: "All",
    duplicatesOnly: "All",
    onboardingRiskOnly: "All",
  });

  const scoredDeals = useMemo(() => {
    const context = buildDuplicateAndCaseContext(deals);
    context.knownOwners = new Set(
      [
        ...deals
          .map((d) => d.owner)
          .filter((v) => v && !PLACEHOLDER_OWNERS.has(String(v).trim().toLowerCase())),
        "Samantha Ortiz",
        "Samantha Lee",
        "Jake Reynolds",
        "Tom Becker",
      ]
    );
    return deals.map((d) => {
      const integrity = runIntegrityCheck({ ...d, __integrityContext: context, __pings: pings });
      const merged = { ...d, ...integrity };
      const scoring = scoreDeal(merged);
      return {
        ...merged,
        provisionalScore: scoring.provisionalScore,
        finalScore: scoring.finalScore,
        scoring,
      };
    });
  }, [deals, pings]);

  const filteredDeals = useMemo(() => {
    return scoredDeals.filter((d) => {
      const matchesSearch =
        !filters.search ||
        [d.id, d.accountName, d.notes, d.owner].join(" ").toLowerCase().includes(filters.search.toLowerCase());
      const matchesOwner = filters.owner === "All" || d.owner === filters.owner;
      const matchesStage = filters.stage === "All" || stageLabel(d.stage) === filters.stage;
      const matchesProduct = filters.product === "All" || d.product === filters.product;
      const matchesIndustry = filters.industry === "All" || d.industry === filters.industry;
      const matchesSize = filters.accountSize === "All" || d.accountSize === filters.accountSize;
      const matchesType = filters.dealType === "All" || d.opportunityType === filters.dealType;

      const score = d.finalScore ?? d.provisionalScore ?? 0;
      const matchesScore =
        filters.scoreRange === "All" ||
        (filters.scoreRange === "80-100" && score >= 80) ||
        (filters.scoreRange === "60-79" && score >= 60 && score < 80) ||
        (filters.scoreRange === "0-59" && score < 60);

      const hasMissing = d.scoring.missing.length > 0;
      const isBlocked = d.integrityStatus === "blocked" || d.scoring.missing.some((m) => m.status === "blocked");
      const matchesMissing = filters.missingOnly === "All" || hasMissing;
      const matchesBlocked = filters.blockedOnly === "All" || isBlocked;
      const matchesIntegrity = filters.integrityOnly === "All" || d.hasIntegrityIssue;
      const matchesNeedsEthan =
        filters.needsEthan === "All" || d.integrityRoutes.some((r) => r.owner === OWNER_MAP.ethan.owner);
      const matchesNeedsDana =
        filters.needsDana === "All" || d.integrityRoutes.some((r) => r.owner === OWNER_MAP.dana.owner);
      const matchesEscAaron =
        filters.escalatedAaron === "All" ||
        d.integrityRoutes.some((r) => pings[r.id]?.status === "escalated_to_aaron");
      const matchesDuplicates = filters.duplicatesOnly === "All" || d.isDuplicate;
      const matchesOnboardingRisk =
        filters.onboardingRiskOnly === "All" || d.integrityFlags.some((f) => f.includes("Onboarding trigger risk"));

      return (
        matchesSearch &&
        matchesOwner &&
        matchesStage &&
        matchesProduct &&
        matchesIndustry &&
        matchesSize &&
        matchesType &&
        matchesScore &&
        matchesMissing &&
        matchesBlocked &&
        matchesIntegrity &&
        matchesNeedsEthan &&
        matchesNeedsDana &&
        matchesEscAaron &&
        matchesDuplicates &&
        matchesOnboardingRisk
      );
    });
  }, [scoredDeals, filters, pings]);

  const selectedDeal = scoredDeals.find((d) => d.id === selectedDealId) || scoredDeals[0];

  function logEvent(event) {
    setActivity((prev) => [
      { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, event, time: new Date().toLocaleString() },
      ...prev,
    ]);
  }

  function openDeal(id) {
    setSelectedDealId(id);
    setDrawerOpen(true);
    setActivePage("Deal Workspace");
    logEvent(`Deal drawer opened for ${id}.`);
  }

  function pingDealOwner(id) {
    const deal = scoredDeals.find((d) => d.id === id);
    if (!deal) return;
    if (deal.integrityStatus !== "clean") {
      logEvent(`Readiness ping blocked for ${id}. Resolve CRM integrity issues first.`);
      return;
    }
    setPings((prev) => ({
      ...prev,
      [`${id}:owner`]: {
        owner: deal.owner,
        status: "first_ping_sent",
        lastPinged: new Date().toLocaleString(),
        escalation: "Reminder in 24h",
      },
    }));
    logEvent(`Ping sent to ${deal.owner} for ${id}.`);
  }

  function pingRoutingItem(dealId, routingId) {
    const team = routingId.split(":")[2]?.toLowerCase();
    const mappedOwner = OWNER_MAP[team]?.owner || "Unassigned";
    setPings((prev) => {
      const existing = prev[routingId];
      const nextStatus = !existing
        ? "first_ping_sent"
        : existing.status === "first_ping_sent"
          ? "reminder_sent"
          : "escalated_to_manager";
      const escalation = nextStatus === "escalated_to_manager" ? `Escalated to ${OWNER_MAP[team]?.manager || "Manager"}` : "Pending";
      return {
        ...prev,
        [routingId]: {
          owner: mappedOwner,
          status: nextStatus,
          lastPinged: new Date().toLocaleString(),
          escalation,
        },
      };
    });
    logEvent(`Routing ping triggered for ${routingId}.`);
  }

  function pingIntegrityItem(routeId, owner) {
    setPings((prev) => {
      const existing = prev[routeId];
      const nextStatus = !existing
        ? "first_ping_sent"
        : existing.status === "first_ping_sent"
          ? "reminder_sent"
          : "escalated_to_aaron";
      return {
        ...prev,
        [routeId]: {
          owner,
          status: nextStatus,
          lastPinged: new Date().toLocaleString(),
          escalation: nextStatus === "escalated_to_aaron" ? `Escalated to ${OWNER_MAP.aaron.owner}` : "Pending",
        },
      };
    });
    logEvent(`Integrity cleanup ping sent for ${routeId}.`);
  }

  function resolveIntegrityIssue(id) {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, integrityManualStatus: "clean" } : d))
    );
    logEvent(`Integrity issues resolved for ${id}; deal can proceed to trusted readiness scoring.`);
  }

  function markIntegrityReviewed(id) {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, integrityManualStatus: "review_needed" } : d))
    );
    logEvent(`Integrity issues marked reviewed for ${id}.`);
  }

  function markComplete(id) {
    const deal = scoredDeals.find((d) => d.id === id);
    if (deal && deal.integrityStatus !== "clean") {
      logEvent(`Cannot mark ${id} complete until CRM integrity issues are resolved.`);
      return;
    }
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        return {
          ...d,
                    sharedInfo: {
            implementationIncluded: false,
            implementationTimeline: "d.sharedInfo.implementationTimeline || \"4 weeks\"",
            setupReady: true,
            ethanAssigned: true,
            danaReviewed: true,
            financeApprovalNeeded: false,
            discountApprovalNeeded: false,
            paymentTermsException: false,
          },
        };
      })
    );
    logEvent(`Mark complete applied to ${id}. Missing items auto-filled for demo.`);
  }

  return (
    <main
      className="min-h-screen px-4 py-6 sm:px-6 lg:px-10"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        fontFamily:
          'Inter, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif',
      }}
    >
      <div className="mx-auto max-w-7xl space-y-5">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Northwoods Deal Command Center</h1>
          <p className="max-w-4xl text-sm" style={{ color: colors.subtleText }}>
            Integrity First &rarr; Scoring Second &rarr; Communication Throughout across CRM cleanup, readiness, and owner routing.
          </p>
        </header>

        <nav className="flex flex-wrap gap-2">
          {PAGE_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActivePage(tab)}
              className="rounded-md border px-3 py-2 text-sm font-medium"
              style={{
                borderColor: activePage === tab ? colors.primary : colors.border,
                backgroundColor: activePage === tab ? "#ccfbf1" : colors.cardBg,
                color: activePage === tab ? "#134e4a" : colors.text,
              }}
            >
              {tab}
            </button>
          ))}
        </nav>

        {activePage === "Executive Dashboard" ? <ExecutiveDashboard deals={deals} scoredDeals={scoredDeals} /> : null}

        {activePage === "Deal Workspace" ? (
          <div className="space-y-4">
            <DealsWorkspace
              deals={deals}
              scoredDeals={filteredDeals}
              filters={filters}
              setFilters={setFilters}
              onOpenDeal={openDeal}
              onMarkComplete={markComplete}
              onPing={pingDealOwner}
            />

            {drawerOpen ? (
              <Card
                title={`Deal Drawer: ${selectedDeal?.accountName || "-"}`}
                subtitle="Score breakdown, required info, owner routing, and activity"
                right={
                  <button
                    onClick={() => setDrawerOpen(false)}
                    className="rounded border px-2 py-1 text-xs"
                    style={{ borderColor: colors.border }}
                  >
                    Close
                  </button>
                }
              >
                <DealDetailPanel
                  deal={selectedDeal}
                  scoring={selectedDeal?.scoring}
                  pings={pings}
                  onPingItem={pingRoutingItem}
                  onPingIntegrityItem={pingIntegrityItem}
                  onResolveIntegrity={resolveIntegrityIssue}
                  onMarkIntegrityReviewed={markIntegrityReviewed}
                  activity={activity.filter((a) => a.event.includes(selectedDeal?.id || ""))}
                />
              </Card>
            ) : null}
          </div>
        ) : null}

        {activePage === "Deal Detail" ? (
          <DealDetailPanel
            deal={selectedDeal}
            scoring={selectedDeal?.scoring}
            pings={pings}
            onPingItem={pingRoutingItem}
            onPingIntegrityItem={pingIntegrityItem}
            onResolveIntegrity={resolveIntegrityIssue}
            onMarkIntegrityReviewed={markIntegrityReviewed}
            activity={activity}
          />
        ) : null}

        {activePage === "Scoring Rules" ? <ScoringRulesPage /> : null}

        {activePage === "Owner Queue" ? <OwnerQueuePage scoredDeals={scoredDeals} pings={pings} /> : null}
      </div>
    </main>
  );
}
