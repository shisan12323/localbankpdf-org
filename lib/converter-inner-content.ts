import type { ConverterPreset } from "@/lib/converter-presets";

export interface ConverterRichContent {
  layoutVariant: 0 | 1 | 2 | 3 | 4;
  coreKeyword: string;
  subPhrase: string;
  longtailPhrase: string;
  scenePhrase: string;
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
  reviews: Array<{ author: string; role: string; context: string; quote: string }>;
  pricingHeading: string;
  pricingSub: string;
  faqHeading: string;
  faqs: Array<{ q: string; a: string }>;
  noticeHeading: string;
  noticeBody: string;
}

export function getConverterRichContent(preset: ConverterPreset, index: number): ConverterRichContent {
  const coreKeyword = preset.h1.split("—")[0].split("(")[0].trim();
  const fmtLabel = preset.defaultFormat.replace("_", " ").toUpperCase();
  const regionLabel = preset.region.toUpperCase();
  const layoutVariant = (index % 5) as 0 | 1 | 2 | 3 | 4;

  const subPhrase = `${preset.bankName} ${fmtLabel} Ledger Export`;
  const longtailPhrase = `Local DSGVO / GDPR ${preset.country} Bank Statement Parsing`;
  const scenePhrase = `${preset.country} Bookkeeping & Tax Audit Workflows`;

  const extraFaqs = [
    {
      q: `How does AI Smart Mode keep my ${preset.bankName} statement private under DSGVO / GDPR?`,
      a: `By default, Classic 100% Offline Mode sends zero network requests. When you switch to AI Smart Mode to auto-tag SKR03, SKR04, QuickBooks, Xero, or freee accounting codes, the local Redaction Shield masks IBANs, 6+ digit account IDs, and email addresses inside your browser before transmitting anonymized merchant labels.`,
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
    trustBadges: [
      "0 Bytes Uploaded (Browser RAM Only)",
      `${preset.currency} · ${regionLabel} Decimal Auto-Detect`,
      "Running-Balance Math Verification",
      "AI Redacted Bookkeeping + Offline Classic Tab",
    ],
    whyHeading: `Why Accountants Use Our ${coreKeyword} Instead of Cloud Uploaders`,
    whyLead: `Uploading raw ${preset.bankName} PDF bank statements to unknown cloud servers creates immediate DSGVO / GDPR exposure and client-confidentiality risk. LocalBankPDF executes pdfjs-dist extraction entirely inside your browser tab.`,
    whyParagraphs: [
      `When closing monthly books for ${scenePhrase.toLowerCase()}, copying multi-page transaction tables out of ${preset.bankName} PDFs breaks European comma decimals, shifts debit/credit signs, and silently drops wrapped description lines. Our ${coreKeyword} engine reads raw (x, y) PDF coordinates locally and verifies every single row against running balance math.`,
      `Need air-gapped processing? Stay in Classic 100% Offline Mode with zero outbound bytes. Want faster ledger coding? Switch to AI Smart Mode (Redacted) to automatically suggest SKR03, SKR04, QuickBooks, Xero, or Japanese freee account codes after your browser masks all IBANs and account numbers.`,
    ],
    specTitle: `${preset.bankName} Parser & Export Spec`,
    specMetrics: [
      { label: "Target Bank / Format", value: `${preset.bankName} (${preset.country})` },
      { label: "Locale & Currency", value: `${regionLabel} Decimal · ${preset.currency}` },
      { label: "Default Export", value: `${fmtLabel} + 9 Accounting Formats` },
      { label: "Data Privacy", value: "0 Bytes Uploaded · Local pdfjs-dist" },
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
        caption: `Browser RAM PDF sandbox combined with optional local IBAN/ID masking for AI bookkeeping tags.`,
        alt: `${coreKeyword} zero-upload browser privacy vault and balance math audit diagram`,
      },
      {
        src: `/img-lb/${preset.slug}/export.webp`,
        title: `${fmtLabel} & Multi-Region Accounting Schemas`,
        caption: `Ready-to-import headers for Excel (.xlsx), DATEV EXTF, MT940, French FEC, QuickBooks, Xero, freee, and OFX.`,
        alt: `${coreKeyword} accounting export formats for Excel DATEV QuickBooks Xero FEC OFX`,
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
        detail: `Confirm the green Running-Balance Reconciled badge (Δ 0.00). Optionally open AI Smart Mode to auto-tag SKR03/SKR04/QuickBooks/Xero/freee accounts with IBANs masked locally.`,
      },
      {
        num: "03",
        title: `Export Clean ${fmtLabel}, Excel, CSV, or MT940`,
        detail: `Export the first 15 rows free right away to verify your import mapping, or export full multi-page statements and batch folders using a one-time page credit pack.`,
      },
    ],
    capabilitiesHeading: `What You Can Reconcile & Export for ${subPhrase}`,
    capabilities: [
      `Parse native text-based ${preset.bankName} PDF statements directly in browser RAM with zero server upload.`,
      `Auto-detect ${preset.country} date conventions and European vs. US decimal separators (${preset.currency}).`,
      `Verify Opening + Credits - Debits = Closing mathematically and flag row-level balance discrepancies.`,
      `Export genuine OOXML .xlsx spreadsheets, UTF-8 BOM CSV, QuickBooks QBO, and Xero bank CSVs in 1 click.`,
      `Generate compliant German DATEV EXTF Buchungsstapel, SWIFT MT940 (.sta), French DGFiP FEC, Japanese freee/Yayoi CSV, and OFX 2.2.`,
      `Auto-classify merchants into SKR03/SKR04/QuickBooks/Xero/freee accounting codes with local IBAN redaction.`,
    ],
    scopeHeading: `In Scope vs. Honest Boundaries for ${longtailPhrase}`,
    inScopeTitle: `Included in This ${preset.bankName} Converter`,
    inScope: [
      `100% browser-local PDF text extraction via pdfjs-dist with live 0-Bytes-Uploaded guarantee.`,
      `Automatic ${preset.currency} decimal/date parsing and full running-balance mathematical verification.`,
      `Dual-mode workbench: AI Smart Mode (Redacted Auto-Accounting) + Classic 100% Offline Mode.`,
      `Free first 15 rows export + permanent one-time page credit packs with zero monthly lock-in.`,
    ],
    outScopeTitle: `Honest Scope & When You Need Something Else`,
    outScope: [
      `Native digital bank PDFs parse with highest precision; heavily skewed camera scans or low-DPI fax images require dedicated OCR preprocessing first.`,
      `Password-encrypted bank PDFs must have their open-password removed locally before dropping into the converter.`,
      `AI accounting account codes (SKR03/SKR04/QuickBooks) are bookkeeping suggestions — final VAT treatment must be reviewed by your accountant.`,
      `Does not connect via Open Banking / PSD2 live bank feeds; designed specifically for historical PDF statements and closed-account archives.`,
    ],
    personasHeading: `Who Uses ${scenePhrase} Every Month`,
    personas: [
      {
        role: `Independent Bookkeeper (${preset.country})`,
        badge: `${fmtLabel} Monthly Close`,
        scenario: `Receives 12 months of ${preset.bankName} PDF statements from a new small-business client who lost live bank-feed access.`,
        outcome: `Parses the entire year locally in minutes, confirms 0.00 balance discrepancy, and imports clean ${fmtLabel} rows without uploading client PII.`,
        takeaway: `Turns an afternoon of manual spreadsheet re-typing into a verified 5-minute import.`,
      },
      {
        role: `SME Controller & Tax Prep Lead`,
        badge: `DSGVO / Audit Ready`,
        scenario: `Company privacy policy strictly prohibits uploading bank statements containing employee salaries and vendor IBANs to cloud PDF converters.`,
        outcome: `Uses Classic 100% Offline Mode to extract verified Excel (.xlsx) and DATEV/FEC workpapers strictly inside local browser memory.`,
        takeaway: `Passes internal IT security review with zero data-processing agreements needed.`,
      },
      {
        role: `Multi-Currency E-Commerce Founder`,
        badge: `Reconciliation & Coding`,
        scenario: `Reconciles payout batches, cloud SaaS charges, and supplier wires across ${preset.currency} accounts before quarterly VAT filing.`,
        outcome: `Switches to AI Smart Mode with Redaction Shield ON to pre-tag recurring vendors and exports clean CSVs for their CPA.`,
        takeaway: `Cuts accountant cleanup bills by delivering pre-reconciled, pre-coded ledgers.`,
      },
    ],
    reviewsHeading: `What Bookkeepers & Founders Say About Our ${coreKeyword}`,
    reviews: [
      {
        author: "Kirsten V.",
        role: "Steuerfachangestellte, Frankfurt",
        context: `${preset.bankName} → ${fmtLabel}`,
        quote: "Checking the running balance row-by-row caught a wrapped multi-line fee immediately. Running locally in the browser solved our DSGVO objection completely.",
      },
      {
        author: "David R.",
        role: "Fractional CFO",
        context: "Multi-bank Excel & QuickBooks import",
        quote: "The free 15-row export let me verify column mapping with our accounting software before buying a $24 one-time Bookkeeper Pack.",
      },
      {
        author: "Kenji A.",
        role: "Accounting Advisor, Tokyo",
        context: "Redacted AI account coding",
        quote: "Masking IBANs and account numbers in the browser before tagging merchant categories is the smartest privacy design I have seen in a PDF tool.",
      },
    ],
    pricingHeading: `One-Time Page Credit Packs for ${subPhrase} — No Subscriptions`,
    pricingSub: `Convert and download the first 15 rows of any ${preset.bankName} statement free. Export full unlimited rows and multi-file batches with permanent one-time page credits.`,
    faqHeading: `${coreKeyword} — Frequently Asked Questions`,
    faqs: allFaqs,
    noticeHeading: `Local Privacy & Accounting Verification Notice`,
    noticeBody: `LocalBankPDF parses PDF files strictly inside your browser's local memory in Classic Offline Mode. Optional AI Smart Mode redacts IBANs, account IDs, and emails locally before suggesting accounting codes. Always reconcile imported totals against your official bank statement before filing tax returns.`,
  };
}
