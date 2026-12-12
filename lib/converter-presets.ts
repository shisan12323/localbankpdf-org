import type { ExportFormatId, ResolvedRegion } from "@/lib/statement-parser";

export interface ConverterPreset {
  slug: string;
  category: "Accounting Formats" | "German & DACH Banks" | "French Banks" | "US & UK Banks" | "Digital & Global Banks" | "Japan & Brazil Banks";
  bankName: string;
  country: string;
  currency: string;
  region: ResolvedRegion;
  defaultFormat: ExportFormatId;
  title: string;
  metaDescription: string;
  h1: string;
  lead: string;
  reconciliationNote: string;
  sections: { h2: string; body: string }[];
  faqs: { q: string; a: string }[];
  sampleText: string;
  ogImage: string;
}

interface PresetSeed {
  slug: string;
  category: ConverterPreset["category"];
  bankName: string;
  country: string;
  currency: string;
  region: ResolvedRegion;
  defaultFormat: ExportFormatId;
  coreKeyword: string;
  subKeyword: string;
  targetSoftware: string;
  ibanOrAcct: string;
  openBal: number;
  rows: [string, string, number][]; // [date, description, signedAmount]
  reconciliationNote: string;
}

function formatAmountForRegion(val: number, region: ResolvedRegion, currency: string): string {
  const sign = val >= 0 ? "+" : "-";
  const abs = Math.abs(val);
  if (region === "jp") {
    return `${sign}${Math.round(abs).toLocaleString("en-US")}`;
  }
  if (region === "eu" || region === "br") {
    const fixed = abs.toFixed(2);
    const [intPart, decPart] = fixed.split(".");
    const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return `${sign}${grouped},${decPart}`;
  }
  const fixed = abs.toFixed(2);
  const [intPart, decPart] = fixed.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${sign}${grouped}.${decPart}${currency === "GBP" ? "" : ""}`;
}

function formatBalForRegion(val: number, region: ResolvedRegion): string {
  const abs = Math.abs(val);
  const prefix = val < 0 ? "-" : "";
  if (region === "jp") {
    return `${prefix}${Math.round(abs).toLocaleString("en-US")}`;
  }
  if (region === "eu" || region === "br") {
    const [intPart, decPart] = abs.toFixed(2).split(".");
    return `${prefix}${intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${decPart}`;
  }
  const [intPart, decPart] = abs.toFixed(2).split(".");
  return `${prefix}${intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}.${decPart}`;
}

function buildSampleStatement(seed: PresetSeed): string {
  const currPrefix =
    seed.currency === "JPY"
      ? "¥"
      : seed.currency === "BRL"
      ? "R$ "
      : seed.currency === "CAD"
      ? "C$"
      : seed.currency === "INR"
      ? "₹"
      : seed.currency === "USD"
      ? "$"
      : seed.currency === "GBP"
      ? "£"
      : "";
  const currSuffix = seed.currency === "EUR" || seed.currency === "CHF" ? ` ${seed.currency}` : "";

  let running = seed.openBal;
  const openLabel =
    seed.region === "br"
      ? `Saldo Anterior: ${currPrefix}${formatBalForRegion(seed.openBal, seed.region)}`
      : seed.region === "eu" && seed.country === "Germany"
      ? `Alter Kontostand: ${formatBalForRegion(seed.openBal, seed.region)} EUR`
      : seed.region === "eu" && seed.country === "France"
      ? `Ancien Solde: ${formatBalForRegion(seed.openBal, seed.region)} EUR`
      : `Opening Balance: ${currPrefix}${formatBalForRegion(seed.openBal, seed.region)}${currSuffix}`;

  const txLines = seed.rows.map(([date, desc, amt]) => {
    running = Math.round((running + amt) * 100) / 100;
    const amtStr = formatAmountForRegion(amt, seed.region, seed.currency);
    const balStr = formatBalForRegion(running, seed.region);
    return `${date}  ${desc.padEnd(42, " ")} ${amtStr.padStart(12, " ")}   ${balStr}`;
  });

  const closeLabel =
    seed.region === "br"
      ? `Saldo Final: ${currPrefix}${formatBalForRegion(running, seed.region)}`
      : seed.region === "eu" && seed.country === "Germany"
      ? `Neuer Kontostand: ${formatBalForRegion(running, seed.region)} EUR`
      : seed.region === "eu" && seed.country === "France"
      ? `Nouveau Solde: ${formatBalForRegion(running, seed.region)} EUR`
      : `Closing Balance: ${currPrefix}${formatBalForRegion(running, seed.region)}${currSuffix}`;

  return [
    `${seed.bankName} Monthly Statement (${seed.country})`,
    `Account: ${seed.ibanOrAcct}   Currency: ${seed.currency}`,
    openLabel,
    ...txLines,
    closeLabel,
  ].join("\n");
}

function materializePreset(seed: PresetSeed): ConverterPreset {
  const shortKw = seed.coreKeyword.length > 48 ? seed.coreKeyword.slice(0, 48).replace(/[\s,&–—-]+$/, "").trim() : seed.coreKeyword;
  const title = `${shortKw} | LocalBankPDF`;
  const privacyTag =
    seed.region === "eu"
      ? "GDPR / DSGVO compliant"
      : seed.region === "uk"
        ? "UK GDPR compliant"
        : "100% browser-local privacy";
  const metaDescription = `Convert ${seed.bankName} PDF statements to ${seed.targetSoftware} 100% locally in your browser. Zero server upload, ${privacyTag}, with automatic running-balance verification.`;
  const h1 = `${seed.coreKeyword} (100% Local Browser Parsing)`;
  const lead = `Turn ${seed.bankName} PDF statements into clean, math-verified ${seed.targetSoftware} files directly inside your browser tab. Zero bytes ever leave your computer.`;

  return {
    slug: seed.slug,
    category: seed.category,
    bankName: seed.bankName,
    country: seed.country,
    currency: seed.currency,
    region: seed.region,
    defaultFormat: seed.defaultFormat,
    title,
    metaDescription,
    h1,
    lead,
    reconciliationNote: seed.reconciliationNote,
    sections: [
      {
        h2: `How ${seed.coreKeyword} Works Without Cloud Uploads`,
        body: `Traditional PDF converters transmit your ${seed.bankName} statements to remote servers, exposing account numbers, payroll transfers, and supplier invoices. LocalBankPDF loads a client-side coordinate parser directly in your browser memory so every transaction row is extracted locally with 0 bytes uploaded.`,
      },
      {
        h2: `Automatic Running-Balance Audit for ${seed.bankName} Statements`,
        body: `${seed.reconciliationNote} Before you download your ${seed.targetSoftware} export, LocalBankPDF sums every credit and debit against the printed opening and closing balances and verifies row-by-row deltas down to 0.00.`,
      },
      {
        h2: `${seed.subKeyword}: Column Mapping & Regional Formatting`,
        body: `Bank statements from ${seed.country} follow specific ${seed.currency} decimal and date conventions. This preset automatically configures regional parsing rules and maps dates, references, payees, debits, and credits into clean ${seed.targetSoftware} columns ready for immediate import.`,
      },
      {
        h2: `${seed.region === "eu" ? "DSGVO, GDPR" : seed.region === "uk" ? "UK GDPR" : "Zero-Upload Privacy"} & Audit-Trail Readiness for ${seed.targetSoftware} Teams`,
        body: `Whether you are a solo founder preparing quarterly tax returns or a bookkeeping practice reconciling dozens of monthly PDFs, LocalBankPDF keeps raw statements off external infrastructure while giving you verifiable, audit-ready exports in seconds.`,
      },
    ],
    faqs: [
      {
        q: `Are my ${seed.bankName} PDF statements uploaded to a server during conversion?`,
        a: `No. LocalBankPDF executes PDF text-coordinate extraction and ${seed.targetSoftware} formatting 100% inside your local browser tab. Zero bytes of your bank statement are sent to any server.`,
      },
      {
        q: `How does LocalBankPDF verify ${seed.bankName} statement accuracy?`,
        a: `Every parsed statement runs through our Running-Balance Math Verification Engine, checking opening balance + total credits - total debits against the closing balance and flagging any row where the running balance delta is non-zero.`,
      },
      {
        q: `Can I test ${seed.coreKeyword} before purchasing a credit pack?`,
        a: `Yes. You can parse your own ${seed.bankName} PDF or load the built-in sample statement immediately and export up to 3 rows free with no account required. One-time credit packs unlock unlimited rows and batch files.`,
      },
      {
        q: `Which accounting platforms accept exports from this ${seed.bankName} converter?`,
        a: `This preset defaults to ${seed.targetSoftware}, and you can switch in one click to Excel (.xlsx), Standard CSV, QuickBooks CSV/QBO, Xero CSV, DATEV EXTF, SWIFT MT940 (.sta), French FEC, freee, Yayoi, or OFX 2.2.`,
      },
    ],
    sampleText: buildSampleStatement(seed),
    ogImage: `/og/converters/${seed.slug}.png`,
  };
}

const PRESET_SEEDS: PresetSeed[] = [
  // 1-8: Accounting Formats
  {
    slug: "bank-statement-pdf-to-excel",
    category: "Accounting Formats",
    bankName: "Global Multi-Bank",
    country: "Worldwide",
    currency: "USD",
    region: "us",
    defaultFormat: "xlsx",
    coreKeyword: "Bank Statement PDF to Excel Converter",
    subKeyword: "Clean XLSX Ledger & Numeric Columns",
    targetSoftware: "Microsoft Excel (.xlsx)",
    ibanOrAcct: "ACCT-884019283",
    openBal: 18420.0,
    rows: [
      ["11/02/2026", "ACH CREDIT CLIENT RETAINER INV-812", 6400.0],
      ["11/05/2026", "CLOUD INFRASTRUCTURE HOSTING FEE", -412.8],
      ["11/09/2026", "VENDOR PAYMENT OFFICE SUPPLIES", -289.45],
      ["11/14/2026", "PAYROLL DIRECT DEPOSIT BATCH 11", -4950.0],
      ["11/21/2026", "WIRE CREDIT CONSULTING MILESTONE", 3850.0],
      ["11/27/2026", "BANK ACCOUNT MAINTENANCE FEE", -18.0],
    ],
    reconciliationNote: "Detects multi-column debit/credit layouts and produces native numeric cells in .xlsx without text-formatted currency errors.",
  },
  {
    slug: "pdf-to-datev-extf-converter",
    category: "Accounting Formats",
    bankName: "DATEV EXTF Buchungsstapel",
    country: "Germany",
    currency: "EUR",
    region: "eu",
    defaultFormat: "datev_extf",
    coreKeyword: "Bank Statement PDF to DATEV EXTF Converter",
    subKeyword: "Soll/Haben & Semicolon DATEV Header",
    targetSoftware: "DATEV EXTF Buchungsstapel CSV",
    ibanOrAcct: "DE89 3704 0044 0532 0130 00",
    openBal: 14200.5,
    rows: [
      ["03.11.2026", "SEPA-Gutschrift KUNDE BERLIN GMBH RE-44", 3900.0],
      ["06.11.2026", "SEPA-Lastschrift HETZNER ONLINE GMBH", -149.9],
      ["10.11.2026", "SEPA-Ueberweisung GEWERBEMIETE NOV", -1650.0],
      ["15.11.2026", "SEPA-Gutschrift ALPEN SOFTWARE AG", 2480.0],
      ["21.11.2026", "SEPA-Lastschrift STEUERBERATER HONORAR", -420.0],
      ["28.11.2026", "ENTGELTABSCHLUSS NOVEMBER", -12.5],
    ],
    reconciliationNote: "Outputs the mandatory EXTF;700;21;Buchungsstapel header, German comma decimals, Belegdatum (DDMM), and S/H polarity flags.",
  },
  {
    slug: "pdf-to-mt940-sta-converter",
    category: "Accounting Formats",
    bankName: "SWIFT MT940 Ledger",
    country: "Germany & EU",
    currency: "EUR",
    region: "eu",
    defaultFormat: "mt940_sta",
    coreKeyword: "Bank Statement PDF to MT940 (.sta) Converter",
    subKeyword: "SWIFT Tags :20: :25: :60F: :61: :86: :62F:",
    targetSoftware: "SWIFT MT940 (.sta)",
    ibanOrAcct: "DE44 5001 0517 5407 3249 31",
    openBal: 22150.0,
    rows: [
      ["02.11.2026", "SEPA CREDIT TRANSFER NORDIC LABS", 5120.0],
      ["07.11.2026", "SEPA DIRECT DEBIT ERP LICENSE", -380.0],
      ["13.11.2026", "SEPA TRANSFER LOGISTICS PARTNER", -1190.4],
      ["19.11.2026", "SEPA CREDIT TRANSFER INV-2026-901", 2740.0],
      ["26.11.2026", "SEPA DIRECT DEBIT TELECOM EUROPE", -94.6],
    ],
    reconciliationNote: "Generates valid SWIFT MT940 statement blocks with opening (:60F:) and closing (:62F:) balances verified against all :61: transaction lines.",
  },
  {
    slug: "pdf-to-french-fec-converter",
    category: "Accounting Formats",
    bankName: "DGFiP French FEC",
    country: "France",
    currency: "EUR",
    region: "eu",
    defaultFormat: "french_fec",
    coreKeyword: "Bank Statement PDF to French FEC Converter",
    subKeyword: "18-Column Pipe-Delimited DGFiP FEC",
    targetSoftware: "French FEC (.txt)",
    ibanOrAcct: "FR76 3000 6000 0112 3456 7890 189",
    openBal: 16400.0,
    rows: [
      ["04/11/2026", "VIR SEPA RECU STUDIO MARAIS FACT-108", 4600.0],
      ["08/11/2026", "PRLV SEPA URSSAF COTISATIONS", -1420.5],
      ["12/11/2026", "CB AIR FRANCE DEPLACEMENT PRO", -312.0],
      ["19/11/2026", "VIR SEPA RECU LYON DIGITAL SAS", 2950.0],
      ["25/11/2026", "PRLV SEPA FREE PRO FIBRE", -59.99],
    ],
    reconciliationNote: "Maps every bank line to CompteNum 512000 (Banque) with YYYYMMDD dates and comma-decimal Debit/Credit fields compliant with French FEC rules.",
  },
  {
    slug: "pdf-to-freee-yayoi-csv",
    category: "Accounting Formats",
    bankName: "Japan freee & Yayoi",
    country: "Japan",
    currency: "JPY",
    region: "jp",
    defaultFormat: "freee_csv",
    coreKeyword: "Bank Statement PDF to freee & Yayoi CSV Converter",
    subKeyword: "UTF-8 BOM Japanese Accounting Import",
    targetSoftware: "freee & Yayoi (弥生会計) CSV",
    ibanOrAcct: "001-7482910",
    openBal: 1420000,
    rows: [
      ["2026/11/03", "FURIKOMI SHINJUKU MEDIA KK", 550000],
      ["2026/11/07", "KOUZA FURIKAE OFFICE RENT", -220000],
      ["2026/11/12", "CARD PAYMENT CLOUD SERVER JP", -38500],
      ["2026/11/18", "FURIKOMI KYOTO STUDIO INC", 330000],
      ["2026/11/25", "TRANSFER FEE BANK CHARGE", -440],
    ],
    reconciliationNote: "Preserves exact integer JPY balances with zero floating-point drift and encodes UTF-8 BOM so Japanese headers open cleanly in Excel, freee, and Yayoi.",
  },
  {
    slug: "pdf-to-ofx-brazil-converter",
    category: "Accounting Formats",
    bankName: "Brazilian & Global OFX 2.2",
    country: "Brazil",
    currency: "BRL",
    region: "br",
    defaultFormat: "ofx_22",
    coreKeyword: "Extrato Bancário PDF to OFX 2.2 Converter",
    subKeyword: "Conta Azul, Omie & ERP OFX Export",
    targetSoftware: "OFX 2.2 (.ofx)",
    ibanOrAcct: "AG 0341 CC 88421-9",
    openBal: 31800.0,
    rows: [
      ["03/11/2026", "PIX RECEBIDO AGENCIA SUL LTDA", 9400.0],
      ["07/11/2026", "PAGTO BOLETO ALUGUEL COMERCIAL", -3850.0],
      ["12/11/2026", "DEBITO AUTOMATICO ENERGIA ELETRICA", -642.8],
      ["18/11/2026", "TED RECEBIDA PROJETO VERDE SA", 6150.0],
      ["26/11/2026", "PAGTO GUIA DAS SIMPLES NACIONAL", -2190.2],
    ],
    reconciliationNote: "Converts R$ 1.234,56 Brazilian currency notation into strict OFX 2.2 dot-decimal <TRNAMT> nodes with unique <FITID> identifiers to prevent duplicate imports.",
  },
  {
    slug: "pdf-to-quickbooks-qbo-csv",
    category: "Accounting Formats",
    bankName: "QuickBooks QBO & CSV",
    country: "United States & Canada",
    currency: "USD",
    region: "us",
    defaultFormat: "quickbooks_qbo",
    coreKeyword: "Bank Statement PDF to QuickBooks QBO & CSV Converter",
    subKeyword: "QuickBooks Online & Desktop Web Connect",
    targetSoftware: "QuickBooks QBO & CSV",
    ibanOrAcct: "CHK-009284716",
    openBal: 24610.25,
    rows: [
      ["11/02/2026", "ACH CREDIT SHOPIFY PAYOUT 7741", 7280.4],
      ["11/06/2026", "CARD PURCHASE GOOGLE WORKSPACE", -144.0],
      ["11/11/2026", "ACH DEBIT ADP PAYROLL SERVICES", -5420.0],
      ["11/17/2026", "WIRE CREDIT NORTHSTAR RETAIL", 4100.0],
      ["11/24/2026", "CARD PURCHASE UPS SHIPPING", -216.65],
    ],
    reconciliationNote: "Generates both 3-column QuickBooks CSV (MM/DD/YYYY) and signed Web Connect .qbo XML with <INTU.BID> headers for frictionless bank-feed upload.",
  },
  {
    slug: "pdf-to-xero-bank-csv",
    category: "Accounting Formats",
    bankName: "Xero Bank Statement",
    country: "UK, Australia & Global",
    currency: "GBP",
    region: "uk",
    defaultFormat: "xero_csv",
    coreKeyword: "Bank Statement PDF to Xero Bank CSV Converter",
    subKeyword: "Exact Xero *Date *Amount Payee Headers",
    targetSoftware: "Xero Bank Statement CSV",
    ibanOrAcct: "GB29 NWBK 6016 1331 9268 19",
    openBal: 19240.0,
    rows: [
      ["03/11/2026", "FASTER PAYMENT THAMES CONSULTING", 4850.0],
      ["07/11/2026", "DIRECT DEBIT HMRC VAT PAYMENT", -1920.5],
      ["12/11/2026", "CARD PAYMENT TFL BUSINESS TRAVEL", -84.2],
      ["18/11/2026", "FASTER PAYMENT BRISTOL TECH LTD", 3120.0],
      ["25/11/2026", "DIRECT DEBIT BT BUSINESS FIBRE", -65.3],
    ],
    reconciliationNote: "Formats exact mandatory Xero headers (*Date, *Amount, Payee, Description, Reference, Check Number) so Xero accepts the file on the first upload.",
  },

  // 9-13: German & DACH Banks
  {
    slug: "sparkasse-kontoauszug-pdf-to-datev",
    category: "German & DACH Banks",
    bankName: "Sparkasse",
    country: "Germany",
    currency: "EUR",
    region: "eu",
    defaultFormat: "datev_extf",
    coreKeyword: "Sparkasse Kontoauszug PDF to DATEV & Excel Converter",
    subKeyword: "Sparkasse SEPA & Alter/Neuer Kontostand Audit",
    targetSoftware: "DATEV EXTF & Excel",
    ibanOrAcct: "DE89 3704 0044 0532 0130 00",
    openBal: 12450.8,
    rows: [
      ["02.11.2026", "SEPA-Gutschrift MUELLER GMBH RE-2026-881", 4820.0],
      ["04.11.2026", "SEPA-Lastschrift AWS EMEA SARL", -642.35],
      ["07.11.2026", "SEPA-Ueberweisung BUERO MIETE NOV", -1850.0],
      ["15.11.2026", "SEPA-Gutschrift NORDLICHT DESIGN AG", 2950.0],
      ["24.11.2026", "SEPA-Ueberweisung FINANZAMT UST", -1120.4],
      ["28.11.2026", "Kontofuehrungsgebuehr 11/2026", -14.5],
    ],
    reconciliationNote: "Automatically reads Sparkasse Alter Kontostand and Neuer Kontostand lines and validates every Soll/Haben SEPA transfer in EUR.",
  },
  {
    slug: "deutsche-bank-pdf-to-excel",
    category: "German & DACH Banks",
    bankName: "Deutsche Bank",
    country: "Germany",
    currency: "EUR",
    region: "eu",
    defaultFormat: "xlsx",
    coreKeyword: "Deutsche Bank Statement PDF to Excel & DATEV Converter",
    subKeyword: "Deutsche Bank Business Kontoauszug Parser",
    targetSoftware: "Excel (.xlsx) & DATEV",
    ibanOrAcct: "DE12 7007 0010 0123 4567 00",
    openBal: 34800.0,
    rows: [
      ["03.11.2026", "SEPA-Gutschrift FRANKFURT LOGISTIK GMBH", 8900.0],
      ["06.11.2026", "SEPA-Lastschrift ALLIANZ VERSICHERUNG", -485.6],
      ["11.11.2026", "SEPA-Ueberweisung GEHALT NOVEMBER", -6200.0],
      ["18.11.2026", "SEPA-Gutschrift RHEIN TECH GMBH", 4350.0],
      ["27.11.2026", "ENTGELTE GESCHAEFTSKONTO", -24.4],
    ],
    reconciliationNote: "Handles Deutsche Bank multi-line Verwendungszweck descriptions and keeps Soll/Haben signs aligned with the printed Endsaldo.",
  },
  {
    slug: "commerzbank-pdf-to-csv",
    category: "German & DACH Banks",
    bankName: "Commerzbank",
    country: "Germany",
    currency: "EUR",
    region: "eu",
    defaultFormat: "csv",
    coreKeyword: "Commerzbank Statement PDF to CSV & MT940 Converter",
    subKeyword: "Commerzbank Firmenkonto PDF Extraction",
    targetSoftware: "CSV, Excel & MT940",
    ibanOrAcct: "DE68 2004 0000 0512 3456 00",
    openBal: 27140.2,
    rows: [
      ["02.11.2026", "SEPA-Gutschrift HAMBURG HANDEL KG", 6150.0],
      ["05.11.2026", "SEPA-Lastschrift DHL PAKET GMBH", -318.9],
      ["12.11.2026", "SEPA-Ueberweisung LIEFERANT NORD GMBH", -2840.0],
      ["19.11.2026", "SEPA-Gutschrift STUTTGART AUTOMATION", 3420.0],
      ["26.11.2026", "PREISABSCHLUSS FIRMENKONTO", -19.8],
    ],
    reconciliationNote: "Parses Commerzbank Geschäftskonto PDFs locally with German DD.MM.YYYY dates and verifies the closing balance before CSV or MT940 export.",
  },
  {
    slug: "n26-statement-pdf-to-csv",
    category: "German & DACH Banks",
    bankName: "N26",
    country: "Germany & EU",
    currency: "EUR",
    region: "eu",
    defaultFormat: "csv",
    coreKeyword: "N26 Bank Statement PDF to CSV & Excel Converter",
    subKeyword: "N26 Business & Personal PDF Ledger",
    targetSoftware: "CSV, Excel & DATEV",
    ibanOrAcct: "DE75 1001 1001 2624 8192 04",
    openBal: 8920.45,
    rows: [
      ["03.11.2026", "Incoming Transfer STRIPE PAYMENTS EU", 3240.0],
      ["06.11.2026", "Mastercard FIGMA INC", -45.0],
      ["11.11.2026", "Outgoing Transfer COWORKING BERLIN", -680.0],
      ["17.11.2026", "Incoming Transfer DESIGN RETAINER", 1850.0],
      ["24.11.2026", "Mastercard DEUTSCHE BAHN", -119.45],
    ],
    reconciliationNote: "Cleans N26 card merchant tags and value-date rows into flat accounting tables verified against your monthly opening and closing EUR balance.",
  },
  {
    slug: "ing-diba-kontoauszug-to-excel",
    category: "German & DACH Banks",
    bankName: "ING-DiBa",
    country: "Germany",
    currency: "EUR",
    region: "eu",
    defaultFormat: "xlsx",
    coreKeyword: "ING-DiBa Kontoauszug PDF to Excel & DATEV Converter",
    subKeyword: "ING Girokonto & Extra-Konto PDF Parser",
    targetSoftware: "Excel (.xlsx) & DATEV",
    ibanOrAcct: "DE91 5001 0517 5407 8891 22",
    openBal: 15680.0,
    rows: [
      ["01.11.2026", "Gutschrift HONORAR ABRECHNUNG 10/2026", 4450.0],
      ["05.11.2026", "Lastschrift MIETE WOHNUNG BUERO", -1420.0],
      ["10.11.2026", "Lastschrift STROMVERSORGUNG VATTENFALL", -118.5],
      ["16.11.2026", "Gutschrift PROJEKT BONUS Q4", 1600.0],
      ["22.11.2026", "Visa Abrechnung SOFTWARE ABOS", -234.5],
    ],
    reconciliationNote: "Separates ING Buchungstag and Valuta columns cleanly and reconciles Alter Saldo to Neuer Saldo with 0.00 variance.",
  },

  // 14-16: French Banks
  {
    slug: "bnp-paribas-releve-pdf-to-excel",
    category: "French Banks",
    bankName: "BNP Paribas",
    country: "France",
    currency: "EUR",
    region: "eu",
    defaultFormat: "xlsx",
    coreKeyword: "BNP Paribas Relevé Bancaire PDF to Excel & FEC Converter",
    subKeyword: "BNP Paribas Compte Pro PDF Extraction",
    targetSoftware: "Excel (.xlsx) & French FEC",
    ibanOrAcct: "FR76 3000 4028 3700 0100 4567 891",
    openBal: 19320.0,
    rows: [
      ["03/11/2026", "VIR SEPA RECU ATELIER LUMIERE FACT-219", 6400.0],
      ["06/11/2026", "PRLV SEPA URSSAF ILE DE FRANCE", -2185.5],
      ["10/11/2026", "CB SNCF VOYAGEURS PARIS LYON", -134.0],
      ["18/11/2026", "VIR SEPA RECU MAISON VERNE SAS", 3750.0],
      ["27/11/2026", "FRAIS TENUE DE COMPTE PRO", -29.0],
    ],
    reconciliationNote: "Matches BNP Paribas Ancien Solde and Nouveau Solde against all Débit/Crédit operations and exports directly to Excel or DGFiP FEC.",
  },
  {
    slug: "societe-generale-pdf-to-fec",
    category: "French Banks",
    bankName: "Société Générale",
    country: "France",
    currency: "EUR",
    region: "eu",
    defaultFormat: "french_fec",
    coreKeyword: "Société Générale PDF to FEC & Excel Converter",
    subKeyword: "SG Relevé de Compte to DGFiP FEC",
    targetSoftware: "French FEC (.txt) & Excel",
    ibanOrAcct: "FR76 3000 3012 4000 0200 1982 341",
    openBal: 23750.4,
    rows: [
      ["02/11/2026", "VIR SEPA RECU BORDEAUX CONSEIL SARL", 5200.0],
      ["07/11/2026", "PRLV SEPA DGFIP TVA MENSUELLE", -1890.0],
      ["13/11/2026", "CB OVHCLOUD SERVEURS DEDIES", -248.4],
      ["20/11/2026", "VIR SEPA RECU MARSEILLE STUDIO", 3100.0],
      ["28/11/2026", "COMMISSION INTERVENTION PRO", -32.0],
    ],
    reconciliationNote: "Reconstructs Société Générale multi-line Libellé entries and validates total Debits and Credits before producing 18-column FEC files.",
  },
  {
    slug: "credit-agricole-pdf-to-csv",
    category: "French Banks",
    bankName: "Crédit Agricole",
    country: "France",
    currency: "EUR",
    region: "eu",
    defaultFormat: "csv",
    coreKeyword: "Crédit Agricole Relevé PDF to CSV & Excel Converter",
    subKeyword: "Crédit Agricole Compte Professionnel CSV",
    targetSoftware: "CSV, Excel & FEC",
    ibanOrAcct: "FR76 1820 6002 1065 4321 0987 654",
    openBal: 14890.0,
    rows: [
      ["04/11/2026", "VIR SEPA RECU NANTES AGRO SAS", 4150.0],
      ["09/11/2026", "PRLV SEPA EDF ENTREPRISES", -312.6],
      ["14/11/2026", "CB LEROY MERLIN FOURNITURES", -187.4],
      ["21/11/2026", "VIR SEPA RECU TOULOUSE LABS", 2680.0],
      ["26/11/2026", "COTISATION CARTE BUSINESS", -20.0],
    ],
    reconciliationNote: "Normalizes French space-grouped numbers and comma decimals from Crédit Agricole PDF statements with instant balance proof.",
  },

  // 17-21: US & UK Banks
  {
    slug: "chase-bank-statement-pdf-to-excel",
    category: "US & UK Banks",
    bankName: "Chase Bank",
    country: "United States",
    currency: "USD",
    region: "us",
    defaultFormat: "xlsx",
    coreKeyword: "Chase Bank Statement PDF to Excel & QuickBooks Converter",
    subKeyword: "Chase Business Complete Checking Parser",
    targetSoftware: "Excel (.xlsx) & QuickBooks QBO",
    ibanOrAcct: "000000491827364",
    openBal: 28940.5,
    rows: [
      ["11/03/2026", "ACH CREDIT STRIPE TRANSFER 992148", 9450.0],
      ["11/05/2026", "CARD PURCHASE ADOBE CREATIVE CLOUD", -89.99],
      ["11/08/2026", "ACH DEBIT GUSTO PAYROLL RUN 1108", -6240.0],
      ["11/12/2026", "WIRE CREDIT ACME VENTURES INV-404", 5200.0],
      ["11/25/2026", "ACH DEBIT WEWORK OFFICE MEMBERSHIP", -1450.0],
    ],
    reconciliationNote: "Reconciles Chase Beginning Balance and Ending Balance across deposits, ATM/debit withdrawals, and electronic ACH transfers.",
  },
  {
    slug: "bank-of-america-pdf-to-csv",
    category: "US & UK Banks",
    bankName: "Bank of America",
    country: "United States",
    currency: "USD",
    region: "us",
    defaultFormat: "csv",
    coreKeyword: "Bank of America Statement PDF to CSV & QBO Converter",
    subKeyword: "BofA Business Advantage PDF Ledger",
    targetSoftware: "CSV, Excel & QuickBooks",
    ibanOrAcct: "4460 8821 9034",
    openBal: 41250.0,
    rows: [
      ["11/02/2026", "WIRE TYPE:WIRE IN PACIFIC RETAIL LLC", 11200.0],
      ["11/06/2026", "CHECKCARD AMAZON WEB SERVICES", -742.15],
      ["11/11/2026", "ACH DEBIT INTUIT PAYROLL", -7850.0],
      ["11/19/2026", "ACH CREDIT SQUARE INC DEPOSIT", 4630.4],
      ["11/28/2026", "MONTHLY MAINTENANCE FEE", -16.0],
    ],
    reconciliationNote: "Merges Bank of America Deposits/Additions and Withdrawals/Subtractions sections into one chronologically verified CSV or QBO file.",
  },
  {
    slug: "wells-fargo-statement-to-excel",
    category: "US & UK Banks",
    bankName: "Wells Fargo",
    country: "United States",
    currency: "USD",
    region: "us",
    defaultFormat: "xlsx",
    coreKeyword: "Wells Fargo Statement PDF to Excel & CSV Converter",
    subKeyword: "Wells Fargo Business Checking PDF Parser",
    targetSoftware: "Excel (.xlsx) & QuickBooks",
    ibanOrAcct: "7029184620",
    openBal: 19840.75,
    rows: [
      ["11/04/2026", "ACH CREDIT SUMMIT PARTNERS INV-210", 5800.0],
      ["11/08/2026", "ONLINE TRANSFER BUSINESS RENT", -2400.0],
      ["11/13/2026", "DEBIT CARD FEDEX OFFICE SHIPPING", -138.25],
      ["11/20/2026", "ACH CREDIT CLIENT DEPOSIT 884", 3450.0],
      ["11/27/2026", "ACH DEBIT COMCAST BUSINESS", -189.5],
    ],
    reconciliationNote: "Verifies Wells Fargo Ending Daily Balance values row-by-row so zero transactions are dropped across page breaks.",
  },
  {
    slug: "barclays-statement-pdf-to-csv",
    category: "US & UK Banks",
    bankName: "Barclays",
    country: "United Kingdom",
    currency: "GBP",
    region: "uk",
    defaultFormat: "xero_csv",
    coreKeyword: "Barclays Statement PDF to CSV & Xero Converter",
    subKeyword: "Barclays UK Business Money Out / Money In",
    targetSoftware: "Xero CSV & Excel",
    ibanOrAcct: "20-45-14 83920144",
    openBal: 22480.0,
    rows: [
      ["03/11/2026", "GIRO RECEIVED LONDON STUDIO LTD", 6250.0],
      ["07/11/2026", "DIRECT DEBIT HMRC CORPORATION TAX", -2840.0],
      ["12/11/2026", "CARD PAYMENT TRAINLINE BUSINESS", -112.5],
      ["19/11/2026", "FASTER PAYMENT MANCHESTER MEDIA", 3900.0],
      ["26/11/2026", "BARCLAYS BUSINESS ACCOUNT FEE", -8.5],
    ],
    reconciliationNote: "Maps Barclays Money Out and Money In columns into signed GBP amounts verified against Start Balance and End Balance.",
  },
  {
    slug: "hsbc-bank-statement-to-excel",
    category: "US & UK Banks",
    bankName: "HSBC",
    country: "United Kingdom & Global",
    currency: "GBP",
    region: "uk",
    defaultFormat: "xlsx",
    coreKeyword: "HSBC Bank Statement PDF to Excel & Xero Converter",
    subKeyword: "HSBC Business Paid Out / Paid In Extraction",
    targetSoftware: "Excel (.xlsx) & Xero CSV",
    ibanOrAcct: "40-11-18 61294830",
    openBal: 31620.4,
    rows: [
      ["02/11/2026", "CR EDINBURGH DIGITAL PARTNERS", 7400.0],
      ["06/11/2026", "DD CLOUDFLARE LONDON PRO", -195.0],
      ["13/11/2026", "BP SUPPLIER INVOICE UK-551", -3120.4],
      ["21/11/2026", "CR CAMBRIDGE BIOTECH ADVISORY", 4850.0],
      ["28/11/2026", "DR HSBC MONTHLY CHARGES", -10.0],
    ],
    reconciliationNote: "Cleanly handles HSBC UK CR/DR/BP/DD payment codes and verifies Balance Brought Forward to Balance Carried Forward.",
  },

  // 22-23: Digital & Global Banks
  {
    slug: "revolut-statement-pdf-to-csv",
    category: "Digital & Global Banks",
    bankName: "Revolut Business",
    country: "UK & EU",
    currency: "EUR",
    region: "eu",
    defaultFormat: "csv",
    coreKeyword: "Revolut Statement PDF to CSV & Excel Converter",
    subKeyword: "Revolut Multi-Currency PDF Ledger",
    targetSoftware: "CSV, Excel & Xero",
    ibanOrAcct: "LT12 3250 0981 2345 6789",
    openBal: 11450.0,
    rows: [
      ["03.11.2026", "Transfer from STRIPE EUR PAYOUT", 4120.0],
      ["07.11.2026", "Card payment NOTION LABS INC", -96.0],
      ["12.11.2026", "Transfer to CONTRACTOR STUDIO", -1650.0],
      ["18.11.2026", "Transfer from AMSTERDAM CLIENT BV", 2890.0],
      ["25.11.2026", "Revolut Business Plan Fee", -30.0],
    ],
    reconciliationNote: "Separates Revolut Money Out, Money In, and Running Balance across EUR, GBP, and USD pockets with full math reconciliation.",
  },
  {
    slug: "wise-statement-pdf-to-excel",
    category: "Digital & Global Banks",
    bankName: "Wise Business",
    country: "Global Multi-Currency",
    currency: "USD",
    region: "us",
    defaultFormat: "xlsx",
    coreKeyword: "Wise Statement PDF to Excel & QuickBooks Converter",
    subKeyword: "Wise Multi-Currency Balance Statement Parser",
    targetSoftware: "Excel (.xlsx) & QuickBooks",
    ibanOrAcct: "WISE-USD-831094721",
    openBal: 16820.0,
    rows: [
      ["11/03/2026", "Received money from ACME GLOBAL LTD", 5400.0],
      ["11/07/2026", "Sent money to REMOTE ENGINEER", -2250.0],
      ["11/12/2026", "Card transaction GITHUB ENTERPRISE", -84.0],
      ["11/19/2026", "Received money from SYDNEY AGENCY", 3150.0],
      ["11/26/2026", "Wise Transfer Fee", -16.0],
    ],
    reconciliationNote: "Captures Wise incoming/outgoing transfers and conversion fees while reconciling starting and ending currency balances.",
  },

  // 24-28: Japan & Brazil Banks
  {
    slug: "mufg-bank-statement-to-csv",
    category: "Japan & Brazil Banks",
    bankName: "MUFG Bank (三菱UFJ銀行)",
    country: "Japan",
    currency: "JPY",
    region: "jp",
    defaultFormat: "csv",
    coreKeyword: "MUFG Bank Statement PDF to CSV & freee Converter",
    subKeyword: "三菱UFJ銀行 入出金明細 PDF変換",
    targetSoftware: "CSV, freee & Yayoi",
    ibanOrAcct: "042-1849201",
    openBal: 1850000,
    rows: [
      ["2026/11/02", "FURIKOMI TOKYO TECH LABS INC", 660000],
      ["2026/11/05", "KOUZA FURIKAE NTT COMMUNICATIONS", -24800],
      ["2026/11/10", "FURIKOMI SHIBUYA OFFICE RENT", -285000],
      ["2026/11/14", "FURIKOMI OSAKA DESIGN STUDIO", 440000],
      ["2026/11/28", "BANK TRANSFER FEE MUFG", -550],
    ],
    reconciliationNote: "Verifies exact JPY integer running balances on MUFG corporate statements and outputs UTF-8 BOM CSV for Excel, freee, and Yayoi.",
  },
  {
    slug: "smbc-statement-pdf-to-freee",
    category: "Japan & Brazil Banks",
    bankName: "SMBC (三井住友銀行)",
    country: "Japan",
    currency: "JPY",
    region: "jp",
    defaultFormat: "freee_csv",
    coreKeyword: "SMBC Bank Statement PDF to freee & Excel Converter",
    subKeyword: "三井住友銀行 Web通帳 PDF to freee CSV",
    targetSoftware: "freee CSV & Excel",
    ibanOrAcct: "215-6904182",
    openBal: 2340000,
    rows: [
      ["2026/11/03", "FURIKOMI YOKOHAMA SYSTEMS KK", 820000],
      ["2026/11/08", "KOUZA FURIKAE TOKYO ELECTRIC POWER", -31200],
      ["2026/11/15", "PAYROLL TRANSFER NOVEMBER TEAM", -940000],
      ["2026/11/21", "FURIKOMI FUKUOKA RETAIL CORP", 495000],
      ["2026/11/27", "SMBC WEB21 MONTHLY FEE", -2200],
    ],
    reconciliationNote: "Extracts SMBC Web21 / Web通帳 PDF statements locally with automatic YYYY/MM/DD date parsing and zero-discrepancy JPY balance checks.",
  },
  {
    slug: "itau-extrato-pdf-to-ofx",
    category: "Japan & Brazil Banks",
    bankName: "Itaú Empresas",
    country: "Brazil",
    currency: "BRL",
    region: "br",
    defaultFormat: "ofx_22",
    coreKeyword: "Itaú Extrato PDF to OFX & Excel Converter",
    subKeyword: "Extrato Itaú Empresas para OFX 2.2 e Excel",
    targetSoftware: "OFX 2.2 & Excel",
    ibanOrAcct: "AG 0412 CC 39481-7",
    openBal: 42180.5,
    rows: [
      ["03/11/2026", "PIX RECEBIDO STUDIO PAULISTA LTDA", 14500.0],
      ["06/11/2026", "PAGTO BOLETO ENERGIA ENEL SP", -892.4],
      ["10/11/2026", "PIX ENVIADO FOLHA PAGAMENTO NOV", -9840.0],
      ["14/11/2026", "TED RECEBIDA CLIENTE HORIZONTE SA", 8250.0],
      ["28/11/2026", "TARIFA PACOTE CONTA EMPRESAS", -68.0],
    ],
    reconciliationNote: "Audits Itaú Saldo Anterior to Saldo Final in BRL (R$ 1.234,56) and produces clean OFX 2.2 files for Conta Azul, Omie, and Nibo.",
  },
  {
    slug: "bradesco-extrato-pdf-to-excel",
    category: "Japan & Brazil Banks",
    bankName: "Bradesco Empresas",
    country: "Brazil",
    currency: "BRL",
    region: "br",
    defaultFormat: "xlsx",
    coreKeyword: "Bradesco Extrato PDF to Excel & OFX Converter",
    subKeyword: "Bradesco Net Empresa Extrato PDF Parser",
    targetSoftware: "Excel (.xlsx) & OFX 2.2",
    ibanOrAcct: "AG 1824 CC 55102-3",
    openBal: 28950.0,
    rows: [
      ["04/11/2026", "PIX RECEBIDO COMERCIAL CURITIBA", 11200.0],
      ["08/11/2026", "PAGTO BOLETO FORNECEDOR SUL", -4320.5],
      ["13/11/2026", "DEBITO AUTOMATICO CLARO EMPRESAS", -249.5],
      ["19/11/2026", "TED RECEBIDA SERVICOS MINAS LTDA", 6800.0],
      ["27/11/2026", "TARIFA CESTA EMPRESARIAL", -75.0],
    ],
    reconciliationNote: "Parses Bradesco Net Empresa Crédito/Débito columns locally with Brazilian DD/MM/YYYY dates and verifies the exact BRL closing balance.",
  },
  {
    slug: "nubank-fatura-pdf-to-csv",
    category: "Japan & Brazil Banks",
    bankName: "Nubank",
    country: "Brazil",
    currency: "BRL",
    region: "br",
    defaultFormat: "csv",
    coreKeyword: "Nubank Fatura & Extrato PDF to CSV & Excel Converter",
    subKeyword: "Nubank PJ & Fatura Cartão PDF Parser",
    targetSoftware: "CSV, Excel & OFX",
    ibanOrAcct: "NU-PJ 260-0001-8839201",
    openBal: 15420.0,
    rows: [
      ["02/11/2026", "PIX RECEBIDO CONSULTORIA RIO LTDA", 7600.0],
      ["06/11/2026", "COMPRA CREDITO GOOGLE ADS BRASIL", -1480.0],
      ["11/11/2026", "PAGTO BOLETO CONTABILIDADE DIGITAL", -399.0],
      ["18/11/2026", "PIX RECEBIDO PROJETO DIGITAL SP", 4250.0],
      ["25/11/2026", "COMPRA CREDITO AWS CLOUD BRL", -612.0],
    ],
    reconciliationNote: "Extracts Nubank PJ statements and credit card fatura lines into verified BRL rows ready for Excel, CSV, or OFX reconciliation.",
  },
  // 29-33: High-CPC Multi-Format, Credit Card & Swiss CHF Converters
  {
    slug: "pdf-to-qfx-quicken-converter",
    category: "Accounting Formats",
    bankName: "Quicken Web Connect (.qfx)",
    country: "United States & Canada",
    currency: "USD",
    region: "us",
    defaultFormat: "quicken_qfx",
    coreKeyword: "Bank Statement PDF to QFX Converter (Quicken Web Connect)",
    subKeyword: "Convert PDF Bank Statements to Quicken .qfx",
    targetSoftware: "Quicken Classic & Simplifi (.qfx)",
    ibanOrAcct: "CHK-000084920145",
    openBal: 18420.0,
    rows: [
      ["11/02/2026", "DIRECT DEPOSIT CLIENT RETAINER", 5600.0],
      ["11/06/2026", "UTILITY PAYMENT PG&E BUSINESS", -284.5],
      ["11/12/2026", "OFFICE LEASE DOWNTOWN SUITE", -1950.0],
      ["11/19/2026", "STRIPE PAYOUT SETTLEMENT", 3120.75],
      ["11/27/2026", "SOFTWARE RENEWAL INTUIT", -149.0],
    ],
    reconciliationNote: "Generates valid Quicken Web Connect (.qfx) files with INTU.BID 3000, unique FITIDs, and verified LEDGERBAL directly in your browser.",
  },
  {
    slug: "pdf-to-qif-iif-converter",
    category: "Accounting Formats",
    bankName: "Quicken QIF & QuickBooks Desktop IIF",
    country: "United States & Global",
    currency: "USD",
    region: "us",
    defaultFormat: "quickbooks_iif",
    coreKeyword: "Bank Statement PDF to QIF & QuickBooks Desktop IIF Converter",
    subKeyword: "Convert PDF to Balanced IIF TRNS/SPL & QIF",
    targetSoftware: "QuickBooks Desktop (.iif) & Quicken (.qif)",
    ibanOrAcct: "ACCT-492018442",
    openBal: 22150.0,
    rows: [
      ["11/03/2026", "ACH DEPOSIT ACME CORP INV-884", 7400.0],
      ["11/07/2026", "CHECK #1042 COMMERCIAL INSURANCE", -890.0],
      ["11/14/2026", "PAYROLL RUN BI-WEEKLY", -4250.0],
      ["11/21/2026", "WIRE RECEIVED ENTERPRISE CONTRACT", 6100.0],
      ["11/28/2026", "TELECOM BILL VERIZON", -185.25],
    ],
    reconciliationNote: "Exports balanced QuickBooks Desktop IIF (TRNS/SPL/ENDTRNS) and classic !Type:Bank QIF ledgers locally with zero bank credentials.",
  },
  {
    slug: "credit-card-statement-pdf-to-excel",
    category: "US & UK Banks",
    bankName: "Credit Card Statements (Amex / Chase / Capital One)",
    country: "United States & UK",
    currency: "USD",
    region: "us",
    defaultFormat: "xlsx",
    coreKeyword: "Credit Card Statement PDF to Excel & CSV Converter",
    subKeyword: "Amex, Chase & Capital One Expense PDF to Excel",
    targetSoftware: "Excel (.xlsx), CSV & QuickBooks",
    ibanOrAcct: "CARD-XXXX-4821",
    openBal: 1420.0,
    rows: [
      ["11/02/2026", "DELTA AIR LINES SEATTLE-NYC", -482.6],
      ["11/05/2026", "MARRIOTT DOWNTOWN CONFERENCE", -618.4],
      ["11/10/2026", "AMAZON WEB SERVICES CLOUD", -349.0],
      ["11/16/2026", "AUTOPAY THANK YOU PAYMENT", 1420.0],
      ["11/22/2026", "GOOGLE WORKSPACE SUBSCRIPTION", -96.0],
    ],
    reconciliationNote: "Turns multi-page corporate credit card PDF statements into clean Excel expense tables with verified sign conventions and zero cloud uploads.",
  },
  {
    slug: "swiss-ubs-postfinance-pdf-to-excel",
    category: "German & DACH Banks",
    bankName: "Swiss Banks (UBS / PostFinance / Raiffeisen CHF)",
    country: "Switzerland (CH)",
    currency: "CHF",
    region: "eu",
    defaultFormat: "xlsx",
    coreKeyword: "Swiss UBS & PostFinance CHF Statement PDF to Excel Converter",
    subKeyword: "Switzerland CHF Apostrophe-Thousands PDF Parser",
    targetSoftware: "Excel (.xlsx), Bexio CSV & MT940",
    ibanOrAcct: "CH93 0076 2011 6238 5295 7",
    openBal: 34250.0,
    rows: [
      ["03.11.2026", "QR-RECHNUNG ZURICH ENGINEERING AG", 8450.0],
      ["07.11.2026", "SBB CFF FFS BUSINESS TRAVEL", -186.4],
      ["12.11.2026", "SWISSCOM BUSINESS FIBER", -149.0],
      ["19.11.2026", "GUTSCHRIFT BASEL PHARMA CONSULT", 6200.0],
      ["26.11.2026", "AHV / BVG SOZIALVERSICHERUNG", -2310.6],
    ],
    reconciliationNote: "Natively parses Swiss apostrophe thousands (12'450.80 CHF) and EU comma decimals, reconciling opening to closing CHF balances locally for Bexio & Abacus.",
  },
  {
    slug: "pdf-to-tally-xml-converter",
    category: "Accounting Formats",
    bankName: "TallyPrime / Tally ERP 9 XML",
    country: "Global & India",
    currency: "USD",
    region: "us",
    defaultFormat: "tally_xml",
    coreKeyword: "Bank Statement PDF to Tally XML Converter (TallyPrime)",
    subKeyword: "Convert PDF Bank Statements to Tally Voucher XML",
    targetSoftware: "TallyPrime & Tally ERP 9 (.xml)",
    ibanOrAcct: "ACCT-0049182736",
    openBal: 12500.0,
    rows: [
      ["11/04/2026", "NEFT RECEIPT CLIENT INVOICE 204", 4800.0],
      ["11/09/2026", "VENDOR PAYMENT LOGISTICS CORP", -1650.0],
      ["11/15/2026", "OFFICE RENT NOVEMBER", -1200.0],
      ["11/21/2026", "RTGS RECEIPT ANNUAL RETAINER", 3500.0],
      ["11/28/2026", "BANK CHARGES & GST", -45.0],
    ],
    reconciliationNote: "Generates balanced TallyPrime Receipt and Payment Voucher XML files locally so bookkeepers can import statements directly into Tally without manual entry.",
  },
  // 34-37: High-CPC Government Tax & Audit Converters (UK HMRC MTD, US IRS Audit, US Schedule C, Canada CRA)
  {
    slug: "uk-hmrc-mtd-bank-statement-to-excel",
    category: "US & UK Banks",
    bankName: "UK HMRC MTD ITSA Bridging (Barclays / Lloyds / NatWest / Monzo)",
    country: "United Kingdom (UK)",
    currency: "GBP",
    region: "uk",
    defaultFormat: "uk_hmrc_mtd_csv",
    coreKeyword: "UK HMRC MTD Bank Statement PDF to Excel Bridging Converter",
    subKeyword: "Making Tax Digital (MTD ITSA April 2026) Bank PDF to CSV",
    targetSoftware: "HMRC MTD Bridging CSV, Excel & Xero",
    ibanOrAcct: "SORT 20-45-12 · ACC 84920145",
    openBal: 14820.5,
    rows: [
      ["04/06/2026", "FASTER PAYMENT RENTAL INCOME FLAT 4B", 1850.0],
      ["08/06/2026", "DIRECT DEBIT BRITISH GAS LANDLORD", -142.8],
      ["14/06/2026", "CARD PAYMENT SCREWFIX PROPERTY REPAIR", -218.4],
      ["21/06/2026", "FASTER PAYMENT CONSULTING INV-UK-91", 2400.0],
      ["28/06/2026", "DIRECT DEBIT HMRC ACCOUNTANCY SOFTWARE", -36.0],
    ],
    reconciliationNote: "Automatically tags every GBP transaction with UK HMRC Tax Quarters (Q1–Q4) and separates Income vs. Allowable Expenses with 0.00 balance variance for MTD ITSA April 2026.",
  },
  {
    slug: "irs-audit-bank-statement-reconstruction",
    category: "US & UK Banks",
    bankName: "IRS Tax Audit & CPA Bank Reconstruction",
    country: "United States (US)",
    currency: "USD",
    region: "us",
    defaultFormat: "xlsx",
    coreKeyword: "IRS Tax Audit Bank Statement PDF to Excel Reconstruction",
    subKeyword: "CPA Multi-Month Bank PDF Reconciliation & Anomaly Check",
    targetSoftware: "Audit-Ready Excel (.xlsx) & QuickBooks",
    ibanOrAcct: "ACCT-0009481204",
    openBal: 31450.0,
    rows: [
      ["11/02/2026", "WIRE DEPOSIT CLIENT RETAINER Q4", 8500.0],
      ["11/05/2026", "ACH DEBIT GUSTO PAYROLL TAX", -3420.0],
      ["11/10/2026", "CHECK #2104 COMMERCIAL WAREHOUSE RENT", -2800.0],
      ["11/17/2026", "STRIPE MERCHANT PAYOUT", 4910.25],
      ["11/24/2026", "ACH DEBIT IRS EFTPS ESTIMATED TAX", -1500.0],
    ],
    reconciliationNote: "Verifies Beginning + Deposits − Withdrawals = Ending Balance row-by-row with Delta 0.00 proof — built for CPAs, Enrolled Agents, and IRS audit defense.",
  },
  {
    slug: "us-schedule-c-tax-deduction-csv",
    category: "Accounting Formats",
    bankName: "US IRS Form 1040 Schedule C Tax Deductions",
    country: "United States (US)",
    currency: "USD",
    region: "us",
    defaultFormat: "us_schedule_c_csv",
    coreKeyword: "Bank Statement PDF to IRS Schedule C Tax Deduction CSV",
    subKeyword: "Auto-Map Bank & Card PDFs to IRS Schedule C Expense Lines",
    targetSoftware: "IRS Schedule C CSV & Excel (.xlsx)",
    ibanOrAcct: "BIZ-CHK-482910",
    openBal: 12640.0,
    rows: [
      ["11/03/2026", "ACH CREDIT CLIENT CONSULTING FEE", 6200.0],
      ["11/06/2026", "CARD PURCHASE GOOGLE ADS CAMPAIGN", -480.0],
      ["11/11/2026", "ACH DEBIT WEWORK OFFICE SPACE RENT", -850.0],
      ["11/15/2026", "CARD PURCHASE DELTA AIR LINES FLIGHT", -412.5],
      ["11/21/2026", "ACH DEBIT VERIZON BUSINESS INTERNET", -129.0],
      ["11/27/2026", "CARD PURCHASE HISCOX LIABILITY INSURANCE", -94.5],
    ],
    reconciliationNote: "Automatically maps each bank or credit card transaction to official IRS Form 1040 Schedule C lines (Line 1, 8, 15, 18, 20b, 24a, 25, 27a) locally in your browser.",
  },
  {
    slug: "canada-cra-tax-audit-bank-pdf-to-excel",
    category: "US & UK Banks",
    bankName: "Canada CRA Tax Audit (RBC / TD / Scotiabank / BMO / CIBC)",
    country: "Canada (CA)",
    currency: "CAD",
    region: "us",
    defaultFormat: "xlsx",
    coreKeyword: "Canada CRA Tax & Bank Statement PDF to Excel Converter",
    subKeyword: "RBC, TD, Scotiabank & BMO CAD Statement PDF to Excel",
    targetSoftware: "Excel (.xlsx), QuickBooks Canada & Xero",
    ibanOrAcct: "TRANSIT 01042 · CAD-8492011",
    openBal: 24180.0,
    rows: [
      ["11/02/2026", "INTERAC E-TRANSFER RECEIVED CLIENT INV", 4250.0],
      ["11/07/2026", "PRE-AUTH DEBIT BELL CANADA BUSINESS", -164.5],
      ["11/12/2026", "EFT PAYMENT TORONTO STUDIO LEASE", -2100.0],
      ["11/19/2026", "DIRECT DEPOSIT ONTARIO CONTRACT", 5800.0],
      ["11/26/2026", "CRA GST/HST QUARTERLY REMITTANCE", -1140.5],
    ],
    reconciliationNote: "Converts Canadian bank PDF statements (RBC, TD, BMO, Scotiabank, CIBC) into math-verified CAD Excel & QuickBooks files for CRA GST/HST ITC and 6-year audit retention.",
  },
];

export const CONVERTER_PRESETS: ConverterPreset[] = PRESET_SEEDS.map(materializePreset);

export function getPresetBySlug(slug: string): ConverterPreset | undefined {
  return CONVERTER_PRESETS.find((p) => p.slug === slug);
}

export function getPresetsByCategory(): Record<ConverterPreset["category"], ConverterPreset[]> {
  const grouped = {} as Record<ConverterPreset["category"], ConverterPreset[]>;
  for (const preset of CONVERTER_PRESETS) {
    if (!grouped[preset.category]) grouped[preset.category] = [];
    grouped[preset.category].push(preset);
  }
  return grouped;
}
