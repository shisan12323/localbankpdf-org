import type { ExportFormatId, ParsedStatement, ParsedTransaction } from "@/lib/statement-parser";

export interface ExportArtifact {
  filename: string;
  mimeType: string;
  content: string | Uint8Array;
  formatLabel: string;
}

export const EXPORT_FORMAT_META: Record<
  ExportFormatId,
  { label: string; ext: string; badge: string; description: string }
> = {
  xlsx: {
    label: "Excel (.xlsx)",
    ext: "xlsx",
    badge: "Universal",
    description: "Native Microsoft Excel workbook with numeric Debit, Credit, and Running Balance columns.",
  },
  csv: {
    label: "Standard CSV (UTF-8 BOM)",
    ext: "csv",
    badge: "Universal",
    description: "Clean UTF-8 BOM comma-separated ledger ready for Excel, Google Sheets, or Python.",
  },
  quickbooks_csv: {
    label: "QuickBooks CSV",
    ext: "csv",
    badge: "US / Global",
    description: "3-column QuickBooks Online bank feed format (Date, Description, Amount).",
  },
  quickbooks_qbo: {
    label: "QuickBooks Web Connect (.qbo)",
    ext: "qbo",
    badge: "US / CA",
    description: "Structured QuickBooks Desktop & Online Web Connect bank transaction file.",
  },
  quicken_qfx: {
    label: "Quicken Web Connect (.qfx)",
    ext: "qfx",
    badge: "US / CA",
    description: "Quicken Classic & Simplifi Web Connect OFX-QFX file with INTU.BID header.",
  },
  quicken_qif: {
    label: "Quicken Interchange (.qif)",
    ext: "qif",
    badge: "Quicken / GnuCash",
    description: "Classic !Type:Bank Quicken QIF ledger for legacy Quicken, MoneyDance, and GnuCash.",
  },
  quickbooks_iif: {
    label: "QuickBooks Desktop (.iif)",
    ext: "iif",
    badge: "QB Desktop",
    description: "Tab-delimited balanced TRNS/SPL/ENDTRNS journal ready for QuickBooks Desktop IIF import.",
  },
  xero_csv: {
    label: "Xero Bank Statement CSV",
    ext: "csv",
    badge: "UK / AU / Global",
    description: "Exact Xero column headers (*Date, *Amount, Payee, Description, Reference, Check Number).",
  },
  datev_extf: {
    label: "DATEV EXTF Buchungsstapel (.csv)",
    ext: "csv",
    badge: "Germany (DE)",
    description: "German Steuerberater DATEV EXTF header + semicolon-delimited Soll/Haben ledger.",
  },
  mt940_sta: {
    label: "SWIFT MT940 (.sta)",
    ext: "sta",
    badge: "EU / DACH",
    description: "Standard SWIFT MT940 tags (:20:, :25:, :60F:, :61:, :86:, :62F:) for ERP & DATEV import.",
  },
  french_fec: {
    label: "French FEC (.txt)",
    ext: "txt",
    badge: "France (FR)",
    description: "DGFiP Fichier des Ecritures Comptables 18-column pipe-delimited accounting journal.",
  },
  freee_csv: {
    label: "Japan freee CSV",
    ext: "csv",
    badge: "Japan (JP)",
    description: "Japanese freee accounting import format with UTF-8 BOM and JPY tax category columns.",
  },
  yayoi_csv: {
    label: "Japan Yayoi (弥生会計) CSV",
    ext: "csv",
    badge: "Japan (JP)",
    description: "Yayoi Kaikei journal import rows with debit/credit account mapping.",
  },
  ofx_22: {
    label: "OFX 2.2 (.ofx)",
    ext: "ofx",
    badge: "Brazil / Global",
    description: "Open Financial Exchange 2.2 XML for Conta Azul, Omie, GnuCash, and ERP imports.",
  },
  tally_xml: {
    label: "TallyPrime XML (.xml)",
    ext: "xml",
    badge: "Tally / Global",
    description: "TallyPrime & Tally ERP 9 Accounting Voucher XML with balanced Bank & Suspense ledgers.",
  },
  uk_hmrc_mtd_csv: {
    label: "UK HMRC MTD Bridging CSV",
    ext: "csv",
    badge: "UK HMRC 2026",
    description: "HMRC Making Tax Digital (MTD ITSA) quarterly income & allowable expense bridging CSV.",
  },
  us_schedule_c_csv: {
    label: "US IRS Schedule C Tax CSV",
    ext: "csv",
    badge: "US IRS 1040",
    description: "Auto-categorized IRS Form 1040 Schedule C deduction CSV (Lines 1, 8, 15, 18, 20b, 24a, 25, 27a).",
  },
};

function csvEscape(value: string | number | null | undefined, delimiter = ","): string {
  let str = value === null || value === undefined ? "" : String(value);
  // Neutralize spreadsheet formula injection on string cells (preserve numeric values like -123.45)
  if (typeof value === "string" && /^[=+@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (str.includes('"') || str.includes(delimiter) || str.includes("\n") || str.includes("\r")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function formatIsoToDatevDayMonth(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}${m[2]}` : "0101";
}

function formatIsoToYyyymmdd(iso: string): string {
  return iso.replace(/-/g, "").slice(0, 8) || "20261101";
}

function formatIsoToYymmdd(iso: string): string {
  return formatIsoToYyyymmdd(iso).slice(2, 8);
}

function formatEuDecimal(n: number): string {
  return n.toFixed(2).replace(".", ",");
}

// Pure-TypeScript minimal genuine .xlsx (OOXML STORE ZIP) builder — zero external dependencies.
function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildStoreZip(entries: { name: string; data: Uint8Array }[]): Uint8Array {
  const enc = new TextEncoder();
  const localChunks: Uint8Array[] = [];
  const centralChunks: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = enc.encode(entry.name);
    const data = entry.data;
    const crc = crc32(data);

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0, true);
    lv.setUint16(8, 0, true); // STORE
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localChunks.push(localHeader, data);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralChunks.push(centralHeader);
    offset += localHeader.length + data.length;
  }

  const centralSize = centralChunks.reduce((acc, c) => acc + c.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const totalLen = offset + centralSize + eocd.length;
  const out = new Uint8Array(totalLen);
  let cursor = 0;
  for (const c of [...localChunks, ...centralChunks, eocd]) {
    out.set(c, cursor);
    cursor += c.length;
  }
  return out;
}

function buildXlsxBinary(statement: ParsedStatement, rows: ParsedTransaction[]): Uint8Array {
  const enc = new TextEncoder();
  const headers = ["Date", "Description", "Reference", "Debit", "Credit", "Amount", "Running Balance", "Reconciled"];
  const sheetRows: string[] = [];

  const renderCell = (colIdx: number, rowNum: number, val: string | number | null) => {
    const colLetter = String.fromCharCode(65 + colIdx);
    const ref = `${colLetter}${rowNum}`;
    if (typeof val === "number" && Number.isFinite(val)) {
      return `<c r="${ref}"><v>${val}</v></c>`;
    }
    return `<c r="${ref}" t="inlineStr"><is><t>${xmlEscape(val === null ? "" : String(val))}</t></is></c>`;
  };

  sheetRows.push(`<row r="1">${headers.map((h, i) => renderCell(i, 1, h)).join("")}</row>`);
  rows.forEach((tx, idx) => {
    const r = idx + 2;
    const cells = [
      tx.date,
      tx.description,
      tx.reference,
      tx.debit,
      tx.credit,
      tx.amount,
      tx.balance ?? "",
      tx.rowReconciled ? "OK" : `DELTA ${tx.balanceDelta ?? 0}`,
    ];
    sheetRows.push(`<row r="${r}">${cells.map((c, i) => renderCell(i, r, c)).join("")}</row>`);
  });

  const worksheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetData>${sheetRows.join("")}</sheetData>
</worksheet>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="Ledger" sheetId="1" r:id="rId1"/></sheets>
</workbook>`;

  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const wbRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
</Relationships>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`;

  return buildStoreZip([
    { name: "[Content_Types].xml", data: enc.encode(contentTypesXml) },
    { name: "_rels/.rels", data: enc.encode(relsXml) },
    { name: "xl/workbook.xml", data: enc.encode(workbookXml) },
    { name: "xl/_rels/workbook.xml.rels", data: enc.encode(wbRelsXml) },
    { name: "xl/worksheets/sheet1.xml", data: enc.encode(worksheetXml) },
  ]);
}

export function generateAccountingExport(
  statement: ParsedStatement,
  format: ExportFormatId,
  maxRows?: number
): ExportArtifact {
  const rows = maxRows ? statement.transactions.slice(0, maxRows) : statement.transactions;
  const safeBase = statement.bankLabel
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32) || "bank-statement";
  const meta = EXPORT_FORMAT_META[format];

  if (format === "xlsx") {
    return {
      filename: `${safeBase}-localbankpdf.xlsx`,
      mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      content: buildXlsxBinary(statement, rows),
      formatLabel: meta.label,
    };
  }

  if (format === "csv") {
    const header = "Date,Description,Reference,Debit,Credit,Amount,Running Balance,Currency,Reconciled";
    const body = rows.map((tx) =>
      [
        tx.date,
        tx.description,
        tx.reference,
        tx.debit.toFixed(2),
        tx.credit.toFixed(2),
        tx.amount.toFixed(2),
        tx.balance !== null ? tx.balance.toFixed(2) : "",
        statement.currency,
        tx.rowReconciled ? "OK" : `DELTA ${tx.balanceDelta ?? 0}`,
      ]
        .map((v) => csvEscape(v))
        .join(",")
    );
    return {
      filename: `${safeBase}-localbankpdf.csv`,
      mimeType: "text/csv;charset=utf-8",
      content: "\uFEFF" + [header, ...body].join("\r\n"),
      formatLabel: meta.label,
    };
  }

  if (format === "quickbooks_csv") {
    const header = "Date,Description,Amount";
    const body = rows.map((tx) => {
      const m = tx.date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      const usDate = m ? `${m[2]}/${m[3]}/${m[1]}` : tx.date;
      return [usDate, tx.description, tx.amount.toFixed(2)].map((v) => csvEscape(v)).join(",");
    });
    return {
      filename: `${safeBase}-quickbooks.csv`,
      mimeType: "text/csv;charset=utf-8",
      content: "\uFEFF" + [header, ...body].join("\r\n"),
      formatLabel: meta.label,
    };
  }

  if (format === "xero_csv") {
    const header = "*Date,*Amount,Payee,Description,Reference,Check Number";
    const body = rows.map((tx) =>
      [tx.date, tx.amount.toFixed(2), tx.description.slice(0, 42), tx.description, tx.reference, ""]
        .map((v) => csvEscape(v))
        .join(",")
    );
    return {
      filename: `${safeBase}-xero.csv`,
      mimeType: "text/csv;charset=utf-8",
      content: "\uFEFF" + [header, ...body].join("\r\n"),
      formatLabel: meta.label,
    };
  }

  if (format === "datev_extf") {
    const nowStamp = new Date().toISOString().replace(/[-:T.Z]/g, "").slice(0, 14) + "000";
    const yearStart = `${(rows[0]?.date || "2026-01-01").slice(0, 4)}0101`;
    const datevMeta = `"EXTF";700;21;"Buchungsstapel";12;${nowStamp};;"LB";"LocalBankPDF";"";10001;10001;${yearStart};4;;;${statement.currency};;;;;;;;;`;
    const cols =
      "Umsatz (ohne Soll/Haben-Kz);Soll/Haben-Kennzeichen;WKZ Umsatz;Kurs;Basis-Umsatz;WKZ Basis-Umsatz;Konto;Gegenkonto (ohne BU-Schluessel);BU-Schluessel;Belegdatum;Belegfeld 1;Belegfeld 2;Skonto;Buchungstext";
    const body = rows.map((tx) => {
      const sh = tx.amount >= 0 ? "S" : "H";
      const absEu = formatEuDecimal(Math.abs(tx.amount));
      return [
        absEu,
        sh,
        statement.currency,
        "",
        "",
        "",
        "1200",
        "1360",
        "",
        formatIsoToDatevDayMonth(tx.date),
        tx.reference.slice(0, 36),
        "",
        "",
        tx.description.slice(0, 60),
      ]
        .map((v) => csvEscape(v, ";"))
        .join(";");
    });
    return {
      filename: `EXTF_${safeBase}_DATEV.csv`,
      mimeType: "text/csv;charset=utf-8",
      content: "\uFEFF" + [datevMeta, cols, ...body].join("\r\n"),
      formatLabel: meta.label,
    };
  }

  if (format === "mt940_sta") {
    const openBal = statement.audit.openingBalance ?? 0;
    const closeBal = statement.audit.closingBalance ?? statement.audit.computedClosing ?? openBal;
    const firstDate = formatIsoToYymmdd(rows[0]?.date || "2026-11-01");
    const lastDate = formatIsoToYymmdd(rows[rows.length - 1]?.date || "2026-11-30");
    const acct = statement.accountHint.replace(/\s+/g, "").slice(0, 34) || "DE89370400440532013000";

    const lines: string[] = [
      `:20:LBP${firstDate}001`,
      `:25:${acct}`,
      `:28C:00001/001`,
      `:60F:${openBal >= 0 ? "C" : "D"}${firstDate}${statement.currency}${formatEuDecimal(Math.abs(openBal))}`,
    ];
    for (const tx of rows) {
      const d6 = formatIsoToYymmdd(tx.date);
      const dc = tx.amount >= 0 ? "C" : "D";
      lines.push(`:61:${d6}${d6.slice(2)}${dc}${formatEuDecimal(Math.abs(tx.amount))}NTRFNONREF//${tx.reference.slice(0, 16)}`);
      lines.push(`:86:999?00BANK TRANSFER?20${tx.description.replace(/\r?\n/g, " ").slice(0, 65)}`);
    }
    lines.push(
      `:62F:${closeBal >= 0 ? "C" : "D"}${lastDate}${statement.currency}${formatEuDecimal(Math.abs(closeBal))}`
    );
    lines.push("-");
    return {
      filename: `${safeBase}-mt940.sta`,
      mimeType: "text/plain;charset=utf-8",
      content: lines.join("\r\n"),
      formatLabel: meta.label,
    };
  }

  if (format === "french_fec") {
    const header =
      "JournalCode|JournalLib|EcritureNum|EcritureDate|CompteNum|CompteLib|CompAuxNum|CompAuxLib|PieceRef|PieceDate|EcritureLib|Debit|Credit|EcritureLet|DateLet|ValidDate|Montantdevise|Idevise";
    // DGFiP Art. A.47 A-1 LPF: each EcritureNum must be double-entry balanced (Sum(Debit) == Sum(Credit)).
    // On PCG 512000 (Banque), bank inflows (tx.credit) are DEBITED and outflows (tx.debit) are CREDITED,
    // balanced against 471000 (Compte d'attente) for accountant reconciliation.
    const body = rows.flatMap((tx, idx) => {
      const d8 = formatIsoToYyyymmdd(tx.date);
      const ecNum = String(idx + 1).padStart(6, "0");
      const lib = tx.description.replace(/\|/g, " ");
      const absStr = formatEuDecimal(Math.abs(tx.amount));
      const bankDebit = formatEuDecimal(tx.credit);
      const bankCredit = formatEuDecimal(tx.debit);
      const bankLine = [
        "BQ", "Banque", ecNum, d8, "512000", "Banque", "", "",
        tx.reference, d8, lib, bankDebit, bankCredit, "", "", d8, absStr, statement.currency,
      ].join("|");
      const suspenseLine = [
        "BQ", "Banque", ecNum, d8, "471000", "Compte d'attente", "", "",
        tx.reference, d8, lib, bankCredit, bankDebit, "", "", d8, absStr, statement.currency,
      ].join("|");
      return [bankLine, suspenseLine];
    });
    return {
      filename: `FEC_${safeBase}_${formatIsoToYyyymmdd(rows[0]?.date || "2026-11-01")}.txt`,
      mimeType: "text/plain;charset=utf-8",
      content: [header, ...body].join("\r\n"),
      formatLabel: meta.label,
    };
  }

  if (format === "freee_csv") {
    const header = "収支区分,管理番号,発生日,決済期日,取引先,勘定科目,税区分,金額,備考";
    const body = rows.map((tx, idx) => {
      const side = tx.amount >= 0 ? "収入" : "支出";
      const acct = tx.amount >= 0 ? "売上高" : "雑費";
      const tax = tx.amount >= 0 ? "課税売上10%" : "課対仕入10%";
      return [
        side,
        `LB-${idx + 1}`,
        tx.date,
        tx.date,
        tx.description.slice(0, 32),
        acct,
        tax,
        Math.round(Math.abs(tx.amount)),
        tx.reference,
      ]
        .map((v) => csvEscape(v))
        .join(",");
    });
    return {
      filename: `${safeBase}-freee.csv`,
      mimeType: "text/csv;charset=utf-8",
      content: "\uFEFF" + [header, ...body].join("\r\n"),
      formatLabel: meta.label,
    };
  }

  if (format === "yayoi_csv") {
    const header = "識別フラグ,伝票No.,決算,取引日付,借方勘定科目,借方補助科目,借方税区分,借方金額,貸方勘定科目,貸方補助科目,貸方税区分,貸方金額,摘要";
    const body = rows.map((tx, idx) => {
      const isInflow = tx.amount >= 0;
      const amt = Math.round(Math.abs(tx.amount));
      return [
        "2000",
        String(idx + 1),
        "",
        tx.date.replace(/-/g, "/"),
        isInflow ? "普通預金" : "支払手数料",
        "",
        "対象外",
        amt,
        isInflow ? "売上高" : "普通預金",
        "",
        "対象外",
        amt,
        tx.description.slice(0, 64),
      ]
        .map((v) => csvEscape(v))
        .join(",");
    });
    return {
      filename: `${safeBase}-yayoi.csv`,
      mimeType: "text/csv;charset=utf-8",
      content: "\uFEFF" + [header, ...body].join("\r\n"),
      formatLabel: meta.label,
    };
  }

  if (format === "quicken_qif") {
    const qifLines: string[] = ["!Type:Bank"];
    for (const tx of rows) {
      const m = tx.date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      const qDate = m ? `${m[2]}/${m[3]}/${m[1]}` : tx.date;
      qifLines.push(`D${qDate}`);
      qifLines.push(`T${tx.amount.toFixed(2)}`);
      qifLines.push(`P${tx.description.replace(/\r?\n/g, " ").slice(0, 64)}`);
      if (tx.reference) qifLines.push(`N${tx.reference.slice(0, 24)}`);
      qifLines.push(`M${tx.description.replace(/\r?\n/g, " ").slice(0, 120)}`);
      qifLines.push("^");
    }
    return {
      filename: `${safeBase}.qif`,
      mimeType: "application/qif",
      content: qifLines.join("\r\n") + "\r\n",
      formatLabel: meta.label,
    };
  }

  if (format === "quickbooks_iif") {
    const iifLines: string[] = [
      "!TRNS\tTRNSID\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT\tDOCNUM\tMEMO",
      "!SPL\tSPLID\tTRNSTYPE\tDATE\tACCNT\tNAME\tAMOUNT\tDOCNUM\tMEMO",
      "!ENDTRNS",
    ];
    rows.forEach((tx, idx) => {
      const m = tx.date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      const usDate = m ? `${m[2]}/${m[3]}/${m[1]}` : tx.date;
      const trnsType = tx.amount >= 0 ? "DEPOSIT" : "CHECK";
      const cleanDesc = tx.description.replace(/[\t\r\n]+/g, " ").slice(0, 64);
      const ref = tx.reference.replace(/[\t\r\n]+/g, " ").slice(0, 24);
      const amt = tx.amount.toFixed(2);
      const offsetAmt = (-tx.amount).toFixed(2);
      iifLines.push(`TRNS\t${idx + 1}\t${trnsType}\t${usDate}\tChecking\t${cleanDesc.slice(0, 32)}\t${amt}\t${ref}\t${cleanDesc}`);
      iifLines.push(`SPL\t${idx + 1}\t${trnsType}\t${usDate}\tUncategorized\t${cleanDesc.slice(0, 32)}\t${offsetAmt}\t${ref}\t${cleanDesc}`);
      iifLines.push("ENDTRNS");
    });
    return {
      filename: `${safeBase}-quickbooks.iif`,
      mimeType: "text/plain;charset=utf-8",
      content: iifLines.join("\r\n") + "\r\n",
      formatLabel: meta.label,
    };
  }

  if (format === "uk_hmrc_mtd_csv") {
    const header = "Date,Description,Reference,HMRC Tax Quarter,Income (GBP),Allowable Expense (GBP),Net Cashflow,Reconciled";
    const getUkQuarter = (iso: string) => {
      const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
      const m = match ? Number(match[2]) : Number(iso.slice(5, 7)) || 1;
      const d = match ? Number(match[3]) : Number(iso.slice(8, 10)) || 1;
      const mmdd = m * 100 + d;
      if (mmdd >= 406 && mmdd <= 705) return "Q1 (6 Apr - 5 Jul)";
      if (mmdd >= 706 && mmdd <= 1005) return "Q2 (6 Jul - 5 Oct)";
      if (mmdd >= 1006 || mmdd <= 105) return "Q3 (6 Oct - 5 Jan)";
      return "Q4 (6 Jan - 5 Apr)";
    };
    const body = rows.map((tx) =>
      [
        tx.date,
        tx.description,
        tx.reference,
        getUkQuarter(tx.date),
        tx.credit > 0 ? tx.credit.toFixed(2) : "0.00",
        tx.debit > 0 ? tx.debit.toFixed(2) : "0.00",
        tx.amount.toFixed(2),
        tx.rowReconciled ? "OK" : `DELTA ${tx.balanceDelta ?? 0}`,
      ]
        .map((v) => csvEscape(v))
        .join(",")
    );
    return {
      filename: `${safeBase}-hmrc-mtd.csv`,
      mimeType: "text/csv;charset=utf-8",
      content: "\uFEFF" + [header, ...body].join("\r\n"),
      formatLabel: meta.label,
    };
  }

  if (format === "us_schedule_c_csv") {
    const header = "Date,Description,Reference,IRS Schedule C Line,Income (USD),Deductible Expense (USD),Reconciled";
    const classifyScheduleC = (tx: ParsedTransaction): string => {
      if (tx.amount >= 0) return "Line 1 - Gross Receipts or Sales";
      const d = tx.description.toUpperCase();
      if (/ADS|GOOGLE ADS|META|FACEBOOK|LINKEDIN|MARKETING/.test(d)) return "Line 8 - Advertising";
      if (/INSURANCE|GEICO|HISCOX|LIABILITY/.test(d)) return "Line 15 - Insurance";
      if (/RENT|WEWORK|LEASE|COWORKING|OFFICE SPACE/.test(d)) return "Line 20b - Rent or Lease";
      if (/AIRLINE|DELTA|UNITED|MARRIOTT|HILTON|UBER|LYFT|HOTEL|FLIGHT/.test(d)) return "Line 24a - Travel";
      if (/VERIZON|AT&T|COMCAST|ELECTRIC|PG&E|UTILITY|INTERNET|TELECOM/.test(d)) return "Line 25 - Utilities";
      if (/OFFICE|STAPLES|PAPER|POSTAGE|FEDEX|UPS|USPS/.test(d)) return "Line 18 - Office Expense";
      return "Line 27a - Other Expenses (Software / Services)";
    };
    const body = rows.map((tx) =>
      [
        tx.date,
        tx.description,
        tx.reference,
        classifyScheduleC(tx),
        tx.credit > 0 ? tx.credit.toFixed(2) : "0.00",
        tx.debit > 0 ? tx.debit.toFixed(2) : "0.00",
        tx.rowReconciled ? "OK" : `DELTA ${tx.balanceDelta ?? 0}`,
      ]
        .map((v) => csvEscape(v))
        .join(",")
    );
    return {
      filename: `${safeBase}-irs-schedule-c.csv`,
      mimeType: "text/csv;charset=utf-8",
      content: "\uFEFF" + [header, ...body].join("\r\n"),
      formatLabel: meta.label,
    };
  }

  if (format === "tally_xml") {
    const vouchers = rows
      .map((tx) => {
        const d8 = formatIsoToYyyymmdd(tx.date);
        const vType = tx.amount >= 0 ? "Receipt" : "Payment";
        const absAmt = Math.abs(tx.amount).toFixed(2);
        const bankIsDeemedPos = tx.amount >= 0 ? "Yes" : "No";
        const bankSigned = tx.amount >= 0 ? `-${absAmt}` : absAmt;
        const offsetIsDeemedPos = tx.amount >= 0 ? "No" : "Yes";
        const offsetSigned = tx.amount >= 0 ? absAmt : `-${absAmt}`;
        return `        <TALLYMESSAGE xmlns:UDF="TallyUDF">
          <VOUCHER VCHTYPE="${vType}" ACTION="Create">
            <DATE>${d8}</DATE>
            <VOUCHERTYPENAME>${vType}</VOUCHERTYPENAME>
            <VOUCHERNUMBER>${xmlEscape(tx.reference)}</VOUCHERNUMBER>
            <NARRATION>${xmlEscape(tx.description)}</NARRATION>
            <ALLLEDGERENTRIES.LIST>
              <LEDGERNAME>Bank Account</LEDGERNAME>
              <ISDEEMEDPOSITIVE>${bankIsDeemedPos}</ISDEEMEDPOSITIVE>
              <AMOUNT>${bankSigned}</AMOUNT>
            </ALLLEDGERENTRIES.LIST>
            <ALLLEDGERENTRIES.LIST>
              <LEDGERNAME>Suspense Account</LEDGERNAME>
              <ISDEEMEDPOSITIVE>${offsetIsDeemedPos}</ISDEEMEDPOSITIVE>
              <AMOUNT>${offsetSigned}</AMOUNT>
            </ALLLEDGERENTRIES.LIST>
          </VOUCHER>
        </TALLYMESSAGE>`;
      })
      .join("\n");
    const tallyDoc = `<?xml version="1.0" encoding="UTF-8"?>
<ENVELOPE>
  <HEADER><TALLYREQUEST>Import Data</TALLYREQUEST></HEADER>
  <BODY>
    <IMPORTDATA>
      <REQUESTDESC><REPORTNAME>Vouchers</REPORTNAME></REQUESTDESC>
      <REQUESTDATA>
${vouchers}
      </REQUESTDATA>
    </IMPORTDATA>
  </BODY>
</ENVELOPE>`;
    return {
      filename: `${safeBase}-tally.xml`,
      mimeType: "application/xml;charset=utf-8",
      content: tallyDoc,
      formatLabel: meta.label,
    };
  }

  // OFX 2.2, QuickBooks QBO, or Quicken QFX
  const isQbo = format === "quickbooks_qbo";
  const isQfx = format === "quicken_qfx";
  const dtStart = formatIsoToYyyymmdd(rows[0]?.date || "2026-11-01") + "000000";
  const dtEnd = formatIsoToYyyymmdd(rows[rows.length - 1]?.date || "2026-11-30") + "235959";
  const acctId = statement.accountHint.replace(/[^A-Z0-9]/gi, "").slice(0, 22) || "000123456789";
  const closeBal = (statement.audit.closingBalance ?? statement.audit.computedClosing ?? 0).toFixed(2);

  const txXml = rows
    .map(
      (tx, idx) => `          <STMTTRN>
            <TRNTYPE>${tx.amount >= 0 ? "CREDIT" : "DEBIT"}</TRNTYPE>
            <DTPOSTED>${formatIsoToYyyymmdd(tx.date)}120000</DTPOSTED>
            <TRNAMT>${tx.amount.toFixed(2)}</TRNAMT>
            <FITID>${formatIsoToYyyymmdd(tx.date)}${String(idx + 1).padStart(4, "0")}</FITID>
            <NAME>${xmlEscape(tx.description.slice(0, 32))}</NAME>
            <MEMO>${xmlEscape(tx.description.slice(0, 120))}</MEMO>
          </STMTTRN>`
    )
    .join("\n");

  const ofxXml = `<?xml version="1.0" encoding="UTF-8"?>
<?OFX OFXHEADER="200" VERSION="220" SECURITY="NONE" OLDFILEUID="NONE" NEWFILEUID="NONE"?>
<OFX>
  <SIGNONMSGSRSV1>
    <SONRS>
      <STATUS><CODE>0</CODE><SEVERITY>INFO</SEVERITY></STATUS>
      <DTSERVER>${dtEnd}</DTSERVER>
      <LANGUAGE>ENG</LANGUAGE>${isQbo || isQfx ? "\n      <INTU.BID>3000</INTU.BID>" : ""}
    </SONRS>
  </SIGNONMSGSRSV1>
  <BANKMSGSRSV1>
    <STMTTRNRS>
      <TRNUID>1</TRNUID>
      <STATUS><CODE>0</CODE><SEVERITY>INFO</SEVERITY></STATUS>
      <STMTRS>
        <CURDEF>${xmlEscape(statement.currency)}</CURDEF>
        <BANKACCTFROM>
          <BANKID>000000000</BANKID>
          <ACCTID>${xmlEscape(acctId)}</ACCTID>
          <ACCTTYPE>CHECKING</ACCTTYPE>
        </BANKACCTFROM>
        <BANKTRANLIST>
          <DTSTART>${dtStart}</DTSTART>
          <DTEND>${dtEnd}</DTEND>
${txXml}
        </BANKTRANLIST>
        <LEDGERBAL>
          <BALAMT>${closeBal}</BALAMT>
          <DTASOF>${dtEnd}</DTASOF>
        </LEDGERBAL>
      </STMTRS>
    </STMTTRNRS>
  </BANKMSGSRSV1>
</OFX>`;

  const ext = isQbo ? "qbo" : isQfx ? "qfx" : "ofx";
  return {
    filename: `${safeBase}.${ext}`,
    mimeType: isQbo ? "application/vnd.intu.qbo" : isQfx ? "application/vnd.intu.qfx" : "application/x-ofx",
    content: ofxXml,
    formatLabel: meta.label,
  };
}
