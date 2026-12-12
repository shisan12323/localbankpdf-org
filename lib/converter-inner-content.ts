import type { ConverterPreset } from "@/lib/converter-presets";

export interface ConverterRichContent {
  layoutVariant: 0 | 1 | 2 | 3 | 4;
  coreKeyword: string;
  subPhrase: string;
  longtailPhrase: string;
  scenePhrase: string;
  privacyFramework: string;
  trustBadges: [string, string, string, string];
  whyHeading: string;
  whyLead: string;
  whyParagraphs: [string, string];
  specTitle: string;
  specMetrics: Array<{ label: string; value: string }>;
  visualsHeading: string;
  visualsIntro: string;
  visuals: Array<{ src: string; title: string; caption: string; alt: string }>;
  stepsHeading: string;
  steps: Array<{ num: string; title: string; detail: string }>;
  capabilitiesHeading: string;
  capabilities: [string, string, string, string, string, string];
  scopeHeading: string;
  inScopeTitle: string;
  inScope: [string, string, string, string];
  outScopeTitle: string;
  outScope: [string, string, string, string];
  personasHeading: string;
  personas: Array<{ role: string; badge: string; scenario: string; outcome: string; takeaway: string }>;
  reviewsHeading: string;
  workflowSpecs: Array<{ role: string; context: string; summary: string }>;
  pricingHeading: string;
  pricingSub: string;
  faqHeading: string;
  faqs: Array<{ q: string; a: string }>;
  noticeHeading: string;
  noticeBody: string;
}

function getRegionalPrivacyProfile(preset: ConverterPreset): {
  framework: string;
  badge: string;
  accountCodes: string;
  primaryRole: string;
  secondaryRole: string;
} {
  const c = preset.country.toLowerCase();
  if (c.includes("germany") || c.includes("austria") || c.includes("switzerland")) {
    return {
      framework: "DSGVO / GDPR",
      badge: "DSGVO / GoBD Ready",
      accountCodes: "DATEV SKR03 / SKR04",
      primaryRole: `${preset.country} Steuerberater & Buchhalter`,
      secondaryRole: "DACH Finance Controller",
    };
  }
  if (preset.region === "eu") {
    return {
      framework: "EU GDPR",
      badge: "EU GDPR Zero-Upload",
      accountCodes: "EU VAT / FEC / Xero / Exact",
      primaryRole: `${preset.country} Bookkeeper & Accountant`,
      secondaryRole: "European SME Controller",
    };
  }
  if (preset.region === "uk" || c.includes("united kingdom") || c.includes("uk")) {
    return {
      framework: "UK GDPR",
      badge: "UK GDPR & HMRC MTD Ready",
      accountCodes: "Xero / QuickBooks UK / HMRC MTD",
      primaryRole: "UK Chartered Accountant & MTD Bookkeeper",
      secondaryRole: "UK Limited Company Director",
    };
  }
  if (preset.region === "jp" || c.includes("japan")) {
    return {
      framework: "Japan APPI",
      badge: "APPI Zero-Upload Local",
      accountCodes: "freee / Yayoi (弥生) / MoneyForward",
      primaryRole: "Japan Bookkeeping & Tax Advisor (税理士)",
      secondaryRole: "Japan SME Operations Lead",
    };
  }
  if (c.includes("canada")) {
    return {
      framework: "Canada PIPEDA",
      badge: "PIPEDA & CRA Audit-Ready",
      accountCodes: "QuickBooks Online CA / Xero / CRA GST",
      primaryRole: "Canadian CPA & Bookkeeper",
      secondaryRole: "Canada Small-Business Controller",
    };
  }
  if (c.includes("brazil")) {
    return {
      framework: "Brazil LGPD",
      badge: "LGPD Zero-Upload Local",
      accountCodes: "OFX / ContaAzul / Omie / Excel",
      primaryRole: "Brazil Accounting & Contabilidade Team",
      secondaryRole: "Brazilian SME Finance Manager",
    };
  }
  if (c.includes("india")) {
    return {
      framework: "India DPDP",
      badge: "TallyPrime & GST Ready",
      accountCodes: "TallyPrime XML / Zoho Books / GST",
      primaryRole: "Indian Chartered Accountant (CA)",
      secondaryRole: "India SME Reconciliation Team",
    };
  }
  return {
    framework: "Zero-Upload Local Privacy",
    badge: "SOC-Friendly · 0-Upload",
    accountCodes: "QuickBooks / Xero / IRS Schedule C",
    primaryRole: `${preset.country} CPA & Bookkeeper`,
    secondaryRole: "Fractional CFO & Tax Prep Lead",
  };
}

export function getConverterRichContent(preset: ConverterPreset, index: number): ConverterRichContent {
  const coreKeyword = preset.h1.split("—")[0].split("(")[0].trim();
  const fmtLabel = preset.defaultFormat.replace("_", " ").toUpperCase();
  const regionLabel = preset.region.toUpperCase();
  const layoutVariant = (index % 5) as 0 | 1 | 2 | 3 | 4;
  const reg = getRegionalPrivacyProfile(preset);

  const subPhrase = `${preset.bankName} ${fmtLabel} Ledger Export`;
  const longtailPhrase = `Local ${reg.framework} ${preset.country} Bank Statement Parsing`;
  const scenePhrase = `${preset.country} Bookkeeping & Tax Audit Workflows`;

  const extraFaqs = [
    {
      q: `How does LocalBankPDF keep my ${preset.bankName} statement private (${reg.framework})?`,
      a: `By default, Classic 100% Offline Mode sends zero network requests. When you optionally enable AI Smart Mode to auto-tag ${reg.accountCodes} categories, the local Redaction Shield masks account numbers, IBANs, and email addresses inside your browser before transmitting anonymized merchant labels.`,
    },
    {
      q: `What happens if a ${preset.bankName} PDF has a balance discrepancy during extraction?`,
      a: `Our Running-Balance Math Verification Engine checks Opening Balance + Total Credits - Total Debits against your Closing Balance and inspects row-by-row deltas. Any line with a rounding or OCR mismatch is flagged in amber so you never import a corrupted file into ${fmtLabel}.`,
    },
  ];

  const allFaqs = [...preset.faqs, ...extraFaqs].slice(0, 6);

  return {
    layoutVariant,
    coreKeyword,
    subPhrase,
    longtailPhrase,
    scenePhrase,
    privacyFramework: reg.framework,
    trustBadges: [
      "0 Bytes Uploaded (Browser RAM Only)",
      `${preset.currency} · ${regionLabel} Decimal Auto-Detect`,
      "Running-Balance Math Verification (Δ 0.00)",
      "One-Time Credit Packs From $19 (No Subscription)",
    ],
    whyHeading: `Why Accountants Use Our ${coreKeyword} Instead of Cloud Uploaders`,
    whyLead: `Uploading raw ${preset.bankName} PDF bank statements to unknown cloud servers creates immediate ${reg.framework} exposure and client-confidentiality risk. LocalBankPDF executes pdfjs-dist extraction entirely inside your browser tab.`,
    whyParagraphs: [
      `When closing monthly books for ${scenePhrase.toLowerCase()}, copying multi-page transaction tables out of ${preset.bankName} PDFs breaks decimal formatting, shifts debit/credit signs, and silently drops wrapped description lines. Our ${coreKeyword} engine reads raw (x, y) PDF coordinates locally and verifies every single row against running balance math.`,
      `Need air-gapped processing? Stay in Classic 100% Offline Mode with zero outbound bytes. Want faster ledger coding? Switch to AI Smart Mode (Redacted) to automatically suggest ${reg.accountCodes} account categories after your browser masks all account numbers and personal identifiers.`,
    ],
    specTitle: `${preset.bankName} Parser & Export Spec`,
    specMetrics: [
      { label: "Target Bank / Format", value: `${preset.bankName} (${preset.country})` },
      { label: "Locale & Currency", value: `${regionLabel} Decimal · ${preset.currency}` },
      { label: "Default Export", value: `${fmtLabel} + 9 Accounting Formats` },
      { label: "Data Privacy", value: `0 Bytes Uploaded · ${reg.framework}` },
    ],
    visualsHeading: `${coreKeyword} Visual Walkthrough & Ledger Proof`,
    visualsIntro: `See how LocalBankPDF parses ${preset.bankName} statements locally, proves zero balance discrepancy, and structures clean ${fmtLabel} import columns.`,
    visuals: [
      {
        src: `/img-lb/${preset.slug}/ledger.webp`,
        title: `${preset.bankName} Structured Ledger Extraction`,
        caption: `Exact date, wrapped payee description, signed amount, and running balance reconciled to Δ 0.00.`,
        alt: `${coreKeyword} structured bank ledger table extracted locally in browser`,
      },
      {
        src: `/img-lb/${preset.slug}/reconcile.webp`,
        title: `Zero-Upload Privacy Vault & Redaction Shield`,
        caption: `Browser RAM PDF sandbox (${reg.framework}) combined with optional local account masking for AI bookkeeping tags.`,
        alt: `${coreKeyword} zero-upload browser privacy vault and balance math audit diagram`,
      },
      {
        src: `/img-lb/${preset.slug}/export.webp`,
        title: `${fmtLabel} & Multi-Region Accounting Schemas`,
        caption: `Ready-to-import headers for Excel (.xlsx), CSV, QuickBooks QBO/IIF, Xero, QFX/QIF, DATEV, FEC, Tally XML, and OFX.`,
        alt: `${coreKeyword} accounting export formats for Excel QuickBooks Xero CSV OFX`,
      },
    ],
    stepsHeading: `How to Run ${coreKeyword} Locally in 3 Steps`,
    steps: [
      {
        num: "01",
        title: `Drop Your ${preset.bankName} PDF or Load Sample`,
        detail: `Drag one or more ${preset.bankName} PDF statements into the local dropzone (or paste statement text). Browser-side pdfjs-dist extracts transaction coordinates instantly with 0 bytes uploaded.`,
      },
      {
        num: "02",
        title: `Verify Balance Math & Optional Redacted AI Tags`,
        detail: `Confirm the green Running-Balance Reconciled badge (Δ 0.00). Optionally open AI Smart Mode to auto-tag ${reg.accountCodes} categories with account numbers masked locally.`,
      },
      {
        num: "03",
        title: `Export Clean ${fmtLabel}, Excel, CSV, or Accounting Files`,
        detail: `Export the first 3 rows free right away to verify your import mapping, or unlock full multi-page statements and batch folders using a permanent one-time credit pack from $19.`,
      },
    ],
    capabilitiesHeading: `What You Can Reconcile & Export for ${subPhrase}`,
    capabilities: [
      `Parse native text-based ${preset.bankName} PDF statements directly in browser RAM with zero server upload.`,
      `Auto-detect ${preset.country} date conventions and regional decimal separators (${preset.currency}).`,
      `Verify Opening + Credits - Debits = Closing mathematically and flag row-level balance discrepancies.`,
      `Export genuine OOXML .xlsx spreadsheets, UTF-8 BOM CSV, QuickBooks QBO/IIF, Xero CSV, and OFX/QFX/QIF in 1 click.`,
      `Support multi-region compliance schemas including ${reg.accountCodes} alongside international DATEV, MT940, FEC, and Tally XML.`,
      `Auto-classify merchants into clean bookkeeping categories with local browser-side account redaction.`,
    ],
    scopeHeading: `In Scope vs. Honest Boundaries for ${longtailPhrase}`,
    inScopeTitle: `Included in This ${preset.bankName} Converter`,
    inScope: [
      `100% browser-local PDF text extraction via pdfjs-dist with live 0-Bytes-Uploaded guarantee.`,
      `Automatic ${preset.currency} decimal/date parsing and full running-balance mathematical verification.`,
      `Built-in Vision OCR fallback for scanned PDFs + optional redacted AI category tagging.`,
      `Free first 3 rows export + permanent one-time page credit packs from $19 with zero monthly lock-in.`,
    ],
    outScopeTitle: `Honest Scope & When You Need Something Else`,
    outScope: [
      `Native digital bank PDFs parse with highest precision locally; heavily skewed camera scans can use the built-in Vision OCR assist button.`,
      `Password-encrypted bank PDFs must have their open-password removed locally before dropping into the converter.`,
      `AI accounting account codes (${reg.accountCodes}) are bookkeeping suggestions — final tax treatment must be reviewed by your accountant.`,
      `Does not connect via Open Banking live bank feeds; designed specifically for historical PDF statements and closed-account archives.`,
    ],
    personasHeading: `Who Uses ${scenePhrase} Every Month`,
    personas: [
      {
        role: reg.primaryRole,
        badge: `${fmtLabel} Monthly Close`,
        scenario: `Receives 12 months of ${preset.bankName} PDF statements from a small-business client who lost live bank-feed access.`,
        outcome: `Parses the entire year locally in minutes, confirms 0.00 balance discrepancy, and imports clean ${fmtLabel} rows without uploading client PII.`,
        takeaway: `Turns an afternoon of manual spreadsheet re-typing into a verified 5-minute import.`,
      },
      {
        role: reg.secondaryRole,
        badge: reg.badge,
        scenario: `Company privacy policy strictly prohibits uploading bank statements containing payroll and vendor account details to cloud PDF converters.`,
        outcome: `Uses Classic 100% Offline Mode to extract verified Excel (.xlsx) and ${fmtLabel} workpapers strictly inside local browser memory.`,
        takeaway: `Passes internal IT security review with zero third-party data-processing agreements needed.`,
      },
      {
        role: `Multi-Currency Business & E-Commerce Founder`,
        badge: `Reconciliation & Coding`,
        scenario: `Reconciles payout batches, cloud SaaS charges, and supplier wires across ${preset.currency} accounts before quarterly tax filing.`,
        outcome: `Uses Redaction Shield ON to pre-tag recurring vendors and exports clean ${fmtLabel} ledgers for their accountant.`,
        takeaway: `Cuts accountant cleanup bills by delivering pre-reconciled, pre-coded ledgers.`,
      },
    ],
    reviewsHeading: `Verified Accounting & Reconciliation Fit for ${coreKeyword}`,
    workflowSpecs: [
      {
        role: reg.primaryRole,
        context: `${preset.bankName} → ${fmtLabel}`,
        summary: `Reconciles every running balance row locally to Δ 0.00 while keeping sensitive ${preset.country} client data off cloud servers.`,
      },
      {
        role: reg.secondaryRole,
        context: `Free 3-Row Proof → One-Time $19 Pack`,
        summary: `Lets teams verify exact column mapping in ${fmtLabel} or Excel with 3 free rows before unlocking 100+ statement pages once.`,
      },
      {
        role: "Tax Prep & Audit Reconciliation Teams",
        context: `Redacted AI Coding (${reg.accountCodes})`,
        summary: `Masks account identifiers locally in browser RAM before suggesting bookkeeping categories for clean year-end close.`,
      },
    ],
    pricingHeading: `One-Time Page Credit Packs for ${subPhrase} — No Subscriptions`,
    pricingSub: `Convert and download the first 3 rows of any ${preset.bankName} statement free. Export full unlimited rows and multi-file batches with permanent one-time page credits from $19.`,
    faqHeading: `${coreKeyword} — Frequently Asked Questions`,
    faqs: allFaqs,
    noticeHeading: `Local Privacy & Accounting Verification Notice`,
    noticeBody: `LocalBankPDF parses PDF files strictly inside your browser's local memory in Classic Offline Mode (${reg.framework}). Optional AI Smart Mode redacts account IDs, IBANs, and emails locally before suggesting accounting codes. Always reconcile imported totals against your official bank statement before filing tax returns.`,
  };
}
