export type RegionFormat = "auto" | "eu" | "us" | "uk" | "jp" | "br";
export type ResolvedRegion = "eu" | "us" | "uk" | "jp" | "br";

export type ExportFormatId =
  | "xlsx"
  | "csv"
  | "quickbooks_csv"
  | "quickbooks_qbo"
  | "quicken_qfx"
  | "quicken_qif"
  | "quickbooks_iif"
  | "xero_csv"
  | "datev_extf"
  | "mt940_sta"
  | "french_fec"
  | "freee_csv"
  | "yayoi_csv"
  | "ofx_22"
  | "tally_xml"
  | "uk_hmrc_mtd_csv"
  | "us_schedule_c_csv";

export interface PdfTextItem {
  str: string;
  x: number;
  y: number;
  page: number;
}

export interface ParsedTransaction {
  id: string;
  date: string; // ISO YYYY-MM-DD
  rawDate: string;
  description: string;
  reference: string;
  debit: number; // positive magnitude for outflow
  credit: number; // positive magnitude for inflow
  amount: number; // signed: credit - debit
  balance: number | null;
  expectedBalance: number | null;
  balanceDelta: number | null; // null if no running balance on row
  rowReconciled: boolean;
  page: number;
}

export interface BalanceAuditResult {
  openingBalance: number | null;
  closingBalance: number | null;
  computedClosing: number | null;
  totalCredits: number;
  totalDebits: number;
  netChange: number;
  discrepancy: number;
  reconciled: boolean;
  discrepancyRowIds: string[];
  checkedRows: number;
}

export interface ParsedStatement {
  bankLabel: string;
  accountHint: string;
  currency: string;
  regionDetected: ResolvedRegion;
  pageCount: number;
  transactions: ParsedTransaction[];
  audit: BalanceAuditResult;
}

export interface BuiltInSample {
  id: string;
  label: string;
  country: string;
  currency: string;
  region: ResolvedRegion;
  defaultFormat: ExportFormatId;
  text: string;
}

export const BUILT_IN_SAMPLES: BuiltInSample[] = [
  {
    id: "sparkasse-de",
    label: "Sparkasse (DE · EUR)",
    country: "Germany",
    currency: "EUR",
    region: "eu",
    defaultFormat: "datev_extf",
    text: `Sparkasse KoelnBonn Kontoauszug Nr. 2026/11
IBAN: DE89 3704 0044 0532 0130 00   Waehrung: EUR
Alter Kontostand vom 31.10.2026: 12.450,80 EUR
02.11.2026  SEPA-Gutschrift MUELLER GMBH RE-2026-881       +4.820,00   17.270,80
04.11.2026  SEPA-Lastschrift AWS EMEA SARL Cloud Hosting     -642,35   16.628,45
07.11.2026  SEPA-Ueberweisung BUERO MIETE NOVEMBER         -1.850,00   14.778,45
11.11.2026  Kartenzahlung DEUTSCHE BAHN FERNVERKEHR          -148,90   14.629,55
15.11.2026  SEPA-Gutschrift NORDLICHT DESIGN AG            +2.950,00   17.579,55
19.11.2026  SEPA-Lastschrift TELEKOM DEUTSCHLAND GMBH         -89,95   17.489,60
24.11.2026  SEPA-Ueberweisung FINANZAMT UMSATZSTEUER       -1.120,40   16.369,20
28.11.2026  Kontofuehrungsgebuehr Abrechnung 11/2026          -14,50   16.354,70
Neuer Kontostand vom 30.11.2026: 16.354,70 EUR`,
  },
  {
    id: "chase-us",
    label: "Chase Business (US · USD)",
    country: "United States",
    currency: "USD",
    region: "us",
    defaultFormat: "quickbooks_qbo",
    text: `JPMorgan Chase Bank, N.A. Business Complete Checking
Account Number: 000000491827364   Currency: USD
Beginning Balance on 11/01/2026: $28,940.50
11/03/2026  ACH Credit STRIPE TRANSFER 992148              +9,450.00   38,390.50
11/05/2026  Card Purchase ADOBE CREATIVE CLOUD                -89.99   38,300.51
11/08/2026  ACH Debit GUSTO PAYROLL RUN 1108               -6,240.00   32,060.51
11/12/2026  Wire Credit ACME VENTURES INV-404              +5,200.00   37,260.51
11/16/2026  ACH Debit VERIZON BUSINESS WIRELESS              -164.25   37,096.26
11/20/2026  Card Purchase DELTA AIR LINES TICKET             -418.60   36,677.66
11/25/2026  ACH Debit WEWORK OFFICE MEMBERSHIP             -1,450.00   35,227.66
11/29/2026  Monthly Service Fee Waived Credit                  +0.00   35,227.66
Ending Balance on 11/30/2026: $35,227.66`,
  },
  {
    id: "bnp-fr",
    label: "BNP Paribas (FR · EUR)",
    country: "France",
    currency: "EUR",
    region: "eu",
    defaultFormat: "french_fec",
    text: `BNP PARIBAS Releve de Compte Professionnel
IBAN: FR76 3000 4028 3700 0100 4567 891   Devise: EUR
Ancien Solde au 31/10/2026: 19.320,00 EUR
03/11/2026  VIR SEPA RECU ATELIER LUMIERE FACT-219         +6.400,00   25.720,00
06/11/2026  PRLV SEPA URSSAF ILE DE FRANCE                 -2.185,50   23.534,50
10/11/2026  CB SNCF VOYAGEURS PARIS LYON                     -134,00   23.400,50
14/11/2026  PRLV SEPA ORANGE BUSINESS SERVICES                -78,40   23.322,10
18/11/2026  VIR SEPA RECU MAISON VERNE SAS                 +3.750,00   27.072,10
22/11/2026  PRLV SEPA OVHCLOUD ROUBAIX                       -215,80   26.856,30
27/11/2026  FRAIS TENUE DE COMPTE PRO                         -29,00   26.827,30
Nouveau Solde au 30/11/2026: 26.827,30 EUR`,
  },
  {
    id: "mufg-jp",
    label: "MUFG Bank (JP · JPY)",
    country: "Japan",
    currency: "JPY",
    region: "jp",
    defaultFormat: "freee_csv",
    text: `MUFG Bank Corporate Account Statement
Account: 042-1849201   Currency: JPY
Opening Balance 2026/11/01: ¥1,850,000
2026/11/02  FURIKOMI TOKYO TECH LABS INC                  +660,000   2,510,000
2026/11/05  KOUZA FURIKAE NTT COMMUNICATIONS               -24,800   2,485,200
2026/11/10  FURIKOMI SHIBUYA OFFICE RENT                  -285,000   2,200,200
2026/11/14  FURIKOMI OSAKA DESIGN STUDIO                  +440,000   2,640,200
2026/11/19  CARD PAYMENT AMAZON WEB SERVICES JP            -52,400   2,587,800
2026/11/25  PAYROLL TRANSFER NOVEMBER STAFF               -720,000   1,867,800
2026/11/28  BANK TRANSFER FEE MUFG                            -550   1,867,250
Closing Balance 2026/11/30: ¥1,867,250`,
  },
  {
    id: "itau-br",
    label: "Itaú Empresas (BR · BRL)",
    country: "Brazil",
    currency: "BRL",
    region: "br",
    defaultFormat: "ofx_22",
    text: `Itau Unibanco Empresas Extrato Mensal
Agencia: 0412 Conta: 39481-7   Moeda: BRL
Saldo Anterior em 31/10/2026: R$ 42.180,50
03/11/2026  PIX RECEBIDO STUDIO PAULISTA LTDA             +14.500,00   56.680,50
06/11/2026  PAGTO BOLETO ENERGIA ENEL SP                     -892,40   55.788,10
10/11/2026  PIX ENVIADO FOLHA PAGAMENTO NOV                -9.840,00   45.948,10
14/11/2026  TED RECEBIDA CLIENTE HORIZONTE SA              +8.250,00   54.198,10
18/11/2026  DEBITO AUTOMATICO VIVO EMPRESAS                  -319,90   53.878,20
24/11/2026  PAGTO IMPOSTO DAS SIMPLES NACIONAL             -3.410,20   50.468,00
28/11/2026  TARIFA PACOTE CONTA EMPRESAS                      -68,00   50.400,00
Saldo Final em 30/11/2026: R$ 50.400,00`,
  },
];

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function detectRegionFromText(text: string): ResolvedRegion {
  if (/¥|JPY|20\d{2}\/\d{1,2}\/\d{1,2}|MUFG|SMBC|三井住友|三菱UFJ/i.test(text)) {
    return "jp";
  }
  if (/R\$|BRL|Ita[uú]|Bradesco|Nubank|PIX|Extrato|Saldo Anterior/i.test(text)) {
    return "br";
  }
  if (/GBP|£|Barclays|HSBC UK|Lloyds|NatWest|Monzo|HMRC|Faster Payment|Sort\s*Code|\bSORT\s*\d{2}-\d{2}-\d{2}|\bGB\d{2}\s*[A-Z]{4}/i.test(text)) {
    return "uk";
  }
  const euNumberHits = (text.match(/\d{1,3}(?:\.\d{3})*,\d{2}/g) || []).length;
  const usNumberHits = (text.match(/\d{1,3}(?:,\d{3})*\.\d{2}/g) || []).length;
  if (
    euNumberHits > usNumberHits ||
    /EUR|PLN|SEK|NOK|DKK|CHF|IBAN|Kontostand|Relev[eé]|Sparkasse|BNP|DATEV|Wyci[aą]g|Bankafschrift|Estratto|Kontoutdrag|Kontoutskrift|Kontoudtog|Tiliote|Extracto/i.test(
      text
    )
  ) {
    return "eu";
  }
  return "us";
}

export function detectCurrencyFromText(text: string, region: ResolvedRegion): string {
  if (/JPY|¥/i.test(text)) return "JPY";
  if (/BRL|R\$/i.test(text)) return "BRL";
  if (/\bINR\b|₹|\bRs\.?\s?\d/i.test(text)) return "INR";
  if (/\bCAD\b|C\$|CA\$|INTERAC|CRA GST\/HST/i.test(text)) return "CAD";
  if (/\bAUD\b|A\$|AU\$/i.test(text)) return "AUD";
  if (/GBP|£|Barclays|HSBC UK|HMRC/i.test(text)) return "GBP";
  if (/CHF/i.test(text)) return "CHF";
  if (/\bPLN\b|zł/i.test(text)) return "PLN";
  if (/\bSEK\b/i.test(text)) return "SEK";
  if (/\bNOK\b/i.test(text)) return "NOK";
  if (/\bDKK\b/i.test(text)) return "DKK";
  if (/EUR|€|IBAN\s*(DE|FR|NL|ES|IT|FI|AT|BE|PT|IE)/i.test(text)) return "EUR";
  if (/USD|\$/i.test(text)) return "USD";
  if (region === "jp") return "JPY";
  if (region === "br") return "BRL";
  if (region === "uk") return "GBP";
  if (region === "eu") return "EUR";
  return "USD";
}

export function parseRegionalNumber(raw: string, region: ResolvedRegion): number | null {
  let cleaned = raw
    .trim()
    .replace(/(?:CA|AU|C|A|R)\$|[€$£¥₹]|zł|\bRs\.?|\bkr\b|EUR|USD|GBP|CAD|AUD|INR|JPY|BRL|CHF|PLN|SEK|NOK|DKK/gi, "")
    .replace(/['’\s\u00a0]+/g, "");
  if (!cleaned) return null;

  let sign = 1;
  if (cleaned.startsWith("(") && cleaned.endsWith(")")) {
    sign = -1;
    cleaned = cleaned.slice(1, -1);
  } else if (cleaned.startsWith("-")) {
    sign = -1;
    cleaned = cleaned.slice(1);
  } else if (cleaned.endsWith("-")) {
    sign = -1;
    cleaned = cleaned.slice(0, -1);
  } else if (cleaned.startsWith("+")) {
    cleaned = cleaned.slice(1);
  }

  if (!/^\d[\d.,]*$/.test(cleaned)) return null;

  if (cleaned.includes(",") && cleaned.includes(".")) {
    // Use the rightmost separator as decimal mark (handles both EU 1.234,56 and Wise/Revolut EUR 1,234.56)
    if (cleaned.lastIndexOf(",") > cleaned.lastIndexOf(".")) {
      cleaned = cleaned.replace(/\./g, "").replace(",", ".");
    } else {
      cleaned = cleaned.replace(/,/g, "");
    }
  } else if (region === "eu" || region === "br") {
    if (cleaned.includes(",")) {
      const parts = cleaned.split(",");
      if (parts[parts.length - 1].length <= 2) {
        cleaned = cleaned.replace(",", ".");
      } else {
        cleaned = cleaned.replace(/,/g, "");
      }
    }
  } else if (region === "jp") {
    cleaned = cleaned.replace(/,/g, "");
  } else {
    // US / UK: 1,234.56
    cleaned = cleaned.replace(/,/g, "");
  }

  const num = Number(cleaned);
  if (!Number.isFinite(num)) return null;
  return round2(num * sign);
}

export function normalizeDate(raw: string, region: ResolvedRegion): string {
  const s = raw.trim();
  // YYYY-MM-DD or YYYY/MM/DD
  let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
  if (m) {
    return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
  }

  // DD.MM.YYYY or DD/MM/YYYY or MM/DD/YYYY
  m = s.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})$/);
  if (m) {
    const a = Number(m[1]);
    const b = Number(m[2]);
    const year = m[3].length === 2 ? `20${m[3]}` : m[3];
    if (region === "us" && a <= 12 && b <= 31) {
      return `${year}-${String(a).padStart(2, "0")}-${String(b).padStart(2, "0")}`;
    }
    // EU / UK / BR: DD/MM/YYYY
    return `${year}-${String(b).padStart(2, "0")}-${String(a).padStart(2, "0")}`;
  }

  return s;
}

/**
 * Reconstruct table lines from pdfjs-dist text items using (x, y) coordinates.
 */
export function extractLinesFromPdfItems(items: PdfTextItem[]): { lines: { text: string; page: number }[]; pageCount: number } {
  const byPage = new Map<number, PdfTextItem[]>();
  for (const item of items) {
    if (!item.str.trim()) continue;
    const list = byPage.get(item.page) || [];
    list.push(item);
    byPage.set(item.page, list);
  }

  const output: { text: string; page: number }[] = [];
  const pages = Array.from(byPage.keys()).sort((a, b) => a - b);

  for (const page of pages) {
    const pageItems = byPage.get(page) || [];
    // Sort top-to-bottom (higher y first in PDF coordinate space)
    pageItems.sort((a, b) => b.y - a.y || a.x - b.x);

    const rows: { y: number; items: PdfTextItem[] }[] = [];
    const yTolerance = 3.5;

    for (const it of pageItems) {
      const existing = rows.find((r) => Math.abs(r.y - it.y) <= yTolerance);
      if (existing) {
        existing.items.push(it);
      } else {
        rows.push({ y: it.y, items: [it] });
      }
    }

    for (const row of rows) {
      row.items.sort((a, b) => a.x - b.x);
      let line = "";
      let prevX: number | null = null;
      for (const it of row.items) {
        if (prevX !== null && it.x - prevX > 14) {
          line += "  ";
        } else if (line.length > 0 && !line.endsWith(" ")) {
          line += " ";
        }
        line += it.str.trim();
        prevX = it.x + it.str.length * 4.5;
      }
      if (line.trim()) {
        output.push({ text: line.trim(), page });
      }
    }
  }

  return { lines: output, pageCount: Math.max(1, pages.length) };
}

const DATE_LINE_REGEX = /^(\d{4}[-/.]\d{1,2}[-/.]\d{1,2}|\d{1,2}[./-]\d{1,2}[./-]\d{2,4})\s+(.+)$/;
// Supports dot/comma/space/NBSP/apostrophe thousands separators (Nordic/Polish/French/Swiss/EU/US)
const NUMBER_TOKEN_REGEX = /(?:[+-]\s*)?(?:(?:CA|AU|C|A|R)\$\s*|[€$£¥₹]\s*)?\(?\d{1,3}(?:(?:[.,'’]| |\u00a0)\d{3})*(?:[.,]\d{2})?\)?(?:-)?/g;

function extractTrailingAmounts(rest: string, region: ResolvedRegion): {
  description: string;
  amount: number | null;
  balance: number | null;
} {
  // Match numeric tokens near the end of the line
  const matches: { text: string; index: number; value: number }[] = [];
  let match: RegExpExecArray | null;
  NUMBER_TOKEN_REGEX.lastIndex = 0;

  while ((match = NUMBER_TOKEN_REGEX.exec(rest)) !== null) {
    const raw = match[0];
    // Skip short integers that are likely reference numbers unless JPY
    const hasDecimals = /[.,]\d{2}\)?-?$/.test(raw);
    const hasSignOrCurrency = /^[+-]|[€$£¥]|R\$/.test(raw);
    const hasThousands = /^\d{1,3}(?:,\d{3})+$/.test(raw.replace(/^[+-]/, ""));
    if (!hasDecimals && !(region === "jp" && (hasSignOrCurrency || hasThousands))) {
      continue;
    }
    const val = parseRegionalNumber(raw, region);
    if (val !== null) {
      matches.push({ text: raw, index: match.index, value: val });
    }
  }

  if (matches.length >= 2) {
    const balToken = matches[matches.length - 1];
    const amtToken = matches[matches.length - 2];
    const description = rest.slice(0, amtToken.index).trim().replace(/\s{2,}/g, " ");
    return {
      description: description || "Bank Transaction",
      amount: amtToken.value,
      balance: balToken.value,
    };
  }

  if (matches.length === 1) {
    const amtToken = matches[0];
    const description = rest.slice(0, amtToken.index).trim().replace(/\s{2,}/g, " ");
    return {
      description: description || "Bank Transaction",
      amount: amtToken.value,
      balance: null,
    };
  }

  return { description: rest.trim(), amount: null, balance: null };
}

export function parseStatementText(
  rawText: string,
  regionPreference: RegionFormat = "auto",
  pageCountOverride?: number
): ParsedStatement {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((text) => ({ text, page: 1 }));
  return parseStatementLines(lines, regionPreference, pageCountOverride || 1);
}

export function parseStatementLines(
  lines: { text: string; page: number }[],
  regionPreference: RegionFormat = "auto",
  pageCount = 1
): ParsedStatement {
  const fullText = lines.map((l) => l.text).join("\n");
  const regionDetected: ResolvedRegion =
    regionPreference === "auto" ? detectRegionFromText(fullText) : regionPreference;
  const currency = detectCurrencyFromText(fullText, regionDetected);

  let bankLabel = "Local Bank Statement";
  let accountHint = "IBAN / Account";
  let openingBalance: number | null = null;
  let closingBalance: number | null = null;

  for (const { text } of lines.slice(0, 6)) {
    if (
      /sparkasse|deutsche bank|commerzbank|n26|ing|bnp|soci[eé]t[eé]|cr[eé]dit agricole|chase|bank of america|wells fargo|barclays|hsbc|revolut|wise|mufg|smbc|ita[uú]|bradesco|nubank|santander|bbva|caixabank|pko|mbank|rabobank|abn amro|intesa|unicredit|swedbank|seb|handelsbanken|dnb|nordea|danske bank|op yrityspankki|osuuspankki|bank/i.test(
        text
      )
    ) {
      bankLabel = text.slice(0, 56);
      break;
    }
  }

  const ibanMatch = fullText.match(/(?:IBAN|Account(?:\s+Number)?|Conta|Kontonummer|Tilinumero|Numer rachunku)\s*[:#]?\s*([A-Z0-9\s-]{6,34})/i);
  if (ibanMatch) {
    accountHint = ibanMatch[1].trim().slice(0, 32);
  }

  for (const { text } of lines) {
    if (
      /alter kontostand|beginning balance|opening balance|ancien solde|saldo anterior|saldo inicial|saldo pocz[aą]tkowe|beginsaldo|saldo iniziale|ing[aå]ende balans|inng[aå]ende saldo|primo saldo|alkusaldo|startsaldo/i.test(
        text
      )
    ) {
      const nums = text.match(/[+-]?\s*(?:R\$\s*|[€$£¥]\s*)?\d{1,3}(?:(?:[.,'’]| |\u00a0)\d{3})*(?:[.,]\d{2})?|\d[\d.,]+/g);
      if (nums && nums.length > 0) {
        const val = parseRegionalNumber(nums[nums.length - 1], regionDetected);
        if (val !== null) openingBalance = val;
      }
    }
    if (
      /neuer kontostand|ending balance|closing balance|nouveau solde|saldo final|saldo ko[nń]cowe|eindsaldo|saldo finale|utg[aå]ende balans|utg[aå]ende saldo|ultimo saldo|loppusaldo|endsaldo/i.test(
        text
      )
    ) {
      const nums = text.match(/[+-]?\s*(?:R\$\s*|[€$£¥]\s*)?\d{1,3}(?:(?:[.,'’]| |\u00a0)\d{3})*(?:[.,]\d{2})?|\d[\d.,]+/g);
      if (nums && nums.length > 0) {
        const val = parseRegionalNumber(nums[nums.length - 1], regionDetected);
        if (val !== null) closingBalance = val;
      }
    }
  }

  const transactions: ParsedTransaction[] = [];
  let rowIndex = 0;

  for (const { text, page } of lines) {
    const match = text.match(DATE_LINE_REGEX);
    if (!match) continue;
    const rawDate = match[1];
    const rest = match[2];
    const { description, amount, balance } = extractTrailingAmounts(rest, regionDetected);
    if (amount === null) continue;

    rowIndex += 1;
    const credit = amount > 0 ? round2(amount) : 0;
    const debit = amount < 0 ? round2(Math.abs(amount)) : 0;
    const refMatch = description.match(/(?:RE|INV|FACT|REF|TXN)[-\s#]?[A-Z0-9-]{3,18}/i);

    transactions.push({
      id: `tx_${rowIndex}`,
      date: normalizeDate(rawDate, regionDetected),
      rawDate,
      description,
      reference: refMatch ? refMatch[0] : `ROW-${String(rowIndex).padStart(3, "0")}`,
      debit,
      credit,
      amount: round2(amount),
      balance,
      expectedBalance: null,
      balanceDelta: null,
      rowReconciled: true,
      page,
    });
  }

  // Running-Balance Math Verification Engine
  let totalCredits = 0;
  let totalDebits = 0;
  for (const tx of transactions) {
    totalCredits = round2(totalCredits + tx.credit);
    totalDebits = round2(totalDebits + tx.debit);
  }
  const netChange = round2(totalCredits - totalDebits);

  // If openingBalance was not explicitly printed, infer from first row's balance - amount
  if (openingBalance === null && transactions.length > 0 && transactions[0].balance !== null) {
    openingBalance = round2(transactions[0].balance - transactions[0].amount);
  }
  if (closingBalance === null && transactions.length > 0) {
    const lastBal = transactions[transactions.length - 1].balance;
    if (lastBal !== null) closingBalance = lastBal;
  }

  let running = openingBalance;
  const discrepancyRowIds: string[] = [];
  let checkedRows = 0;

  for (const tx of transactions) {
    if (running !== null) {
      const expected = round2(running + tx.credit - tx.debit);
      tx.expectedBalance = expected;
      if (tx.balance !== null) {
        checkedRows += 1;
        const delta = round2(tx.balance - expected);
        tx.balanceDelta = delta;
        if (Math.abs(delta) > 0.009) {
          tx.rowReconciled = false;
          discrepancyRowIds.push(tx.id);
        } else {
          tx.rowReconciled = true;
        }
        running = tx.balance;
      } else {
        running = expected;
      }
    } else if (tx.balance !== null) {
      running = tx.balance;
    }
  }

  const computedClosing = openingBalance !== null ? round2(openingBalance + netChange) : null;
  const discrepancy =
    computedClosing !== null && closingBalance !== null
      ? round2(closingBalance - computedClosing)
      : 0;
  const reconciled =
    transactions.length > 0 &&
    Math.abs(discrepancy) <= 0.009 &&
    discrepancyRowIds.length === 0;

  return {
    bankLabel,
    accountHint,
    currency,
    regionDetected,
    pageCount: Math.max(1, pageCount),
    transactions,
    audit: {
      openingBalance,
      closingBalance,
      computedClosing,
      totalCredits,
      totalDebits,
      netChange,
      discrepancy,
      reconciled,
      discrepancyRowIds,
      checkedRows,
    },
  };
}
