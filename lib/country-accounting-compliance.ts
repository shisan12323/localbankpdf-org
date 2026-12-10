import type { ConverterPreset } from "@/lib/converter-presets";

export interface AccountingComplianceProfile {
  jurisdiction: string;
  statuteBadge: string;
  heading: string;
  summary: string;
  rules: Array<{ code: string; title: string; detail: string }>;
  retentionLaw: string;
  importSchema: string;
  privacyPosture: string;
}

export function getAccountingComplianceProfile(preset: ConverterPreset): AccountingComplianceProfile {
  const s = preset.slug;
  const c = preset.country.toLowerCase();

  if (
    s.includes("datev") ||
    s.includes("mt940") ||
    s.includes("sparkasse") ||
    s.includes("deutsche-bank") ||
    s.includes("commerzbank") ||
    s.includes("n26") ||
    s.includes("ing-diba") ||
    c.includes("germany")
  ) {
    return {
      jurisdiction: "Germany (DE) & DACH — DSGVO & GoBD",
      statuteBadge: "DSGVO Art. 5/32 · GoBD · DATEV EXTF v700",
      heading: "German DSGVO Zero-Upload, GoBD Archiving & DATEV Import Compliance",
      summary:
        "German tax advisors (Steuerberater) and GmbH/UG finance teams face strict DSGVO (GDPR) data-processing obligations whenever banking PDFs containing IBANs, employee salaries, and supplier payments leave the company network. LocalBankPDF executes pdfjs-dist locally in browser RAM so zero customer PII is uploaded, while outputting compliant DATEV EXTF v700 and SWIFT MT940 files.",
      rules: [
        { code: "DSGVO Art. 32", title: "Zero-Upload Browser RAM Processing", detail: "Classic 100% Offline Mode transmits 0 bytes over the network — eliminating third-party cloud AVV/DPA processor exposure." },
        { code: "DATEV v700", title: "EXTF Buchungsstapel Format Specification", detail: "UTF-8 BOM, semicolon delimiter (;), German comma decimals (1.234,56 -> 1234,56), DDMM Belegdatum, and S/H Soll-Haben flag." },
        { code: "GoBD / §147 AO", title: "Original Bank PDF Retention Mandate", detail: "Under GoBD, exported CSV/EXTF files are accounting import helpers — always archive the original unaltered bank PDF for 8–10 years." },
        { code: "Δ 0,00 Check", title: "Mathematical Running-Balance Audit", detail: "Reconciles Anfangssaldo + Haben − Soll = Endsaldo across every page before importing into DATEV Kanzlei-Rechnungswesen or Lexoffice." },
      ],
      retentionLaw: "8 years for accounting vouchers / bank statements (§147 Abs. 1 Nr. 4 AO under BEG IV, 10 years for ledgers) in unaltered GoBD format.",
      importSchema: "DATEV EXTF v700 (SKR03 / SKR04 ready) + SWIFT MT940 (.sta tags :20:/:25:/:60F:/:61:/:86:/:62F:).",
      privacyPosture: "0 bytes uploaded in Classic Mode; optional AI SKR03/SKR04 coding masks IBANs & 6+ digit account numbers locally first.",
    };
  }

  if (
    s.includes("fec") ||
    s.includes("bnp-paribas") ||
    s.includes("societe-generale") ||
    s.includes("credit-agricole") ||
    c.includes("france")
  ) {
    return {
      jurisdiction: "France (FR) — RGPD & DGFiP FEC",
      statuteBadge: "RGPD / CNIL · Art. A47 A-1 du LPF (FEC 18 Colonnes)",
      heading: "French RGPD Privacy & DGFiP FEC (Art. A47 A-1 du LPF) Compliance",
      summary:
        "French businesses audited by the DGFiP must produce a compliant Fichier des Écritures Comptables (FEC) matching Article A47 A-1 of the Livre des Procédures Fiscales (LPF). LocalBankPDF parses French relevés bancaires locally inside your browser (RGPD/CNIL compliant) and structures clean 18-column pipe-delimited FEC bank journals.",
      rules: [
        { code: "Art. A47 A-1", title: "Exact 18-Column Pipe-Delimited FEC", detail: "Outputs all 18 mandatory DGFiP headers (JournalCode|JournalLib|...|Montantdevise|Idevise) with YYYYMMDD dates and comma decimals." },
        { code: "PCG 512000", title: "Plan Comptable Général Bank Journal", detail: "Pre-maps Banque journal code (BQ) and account 512000 for rapid import into Pennylane, Sage, Cegid, or Quadratus." },
        { code: "RGPD / CNIL", title: "Zero-Server Financial Confidentiality", detail: "Bank IBANs, client names, and payroll lines never leave your workstation when parsing in Classic 100% Offline Mode." },
        { code: "Solde Δ 0,00", title: "Debit / Credit Balance Proof", detail: "Verifies Solde initial + Crédits − Débits = Solde final before you hand the FEC extract to your expert-comptable." },
      ],
      retentionLaw: "6 years tax audit retention (Art. L102 B LPF) and 10 years commercial code accounting retention (Art. L123-22 Code de commerce).",
      importSchema: "DGFiP FEC (.txt pipe-delimited UTF-8, 18 mandatory columns) + Excel .xlsx & standard CSV.",
      privacyPosture: "100% browser-local pdfjs-dist extraction; zero bank PDFs stored on remote servers.",
    };
  }

  if (
    s.includes("freee") ||
    s.includes("yayoi") ||
    s.includes("mufg") ||
    s.includes("smbc") ||
    c.includes("japan")
  ) {
    return {
      jurisdiction: "Japan (JP) — 個人情報保護法 & 電子帳簿保存法",
      statuteBadge: "APPI · 電子帳簿保存法 · freee / 弥生会計 CSV",
      heading: "Japan Electronic Book Preservation Act (電子帳簿保存法) & freee/Yayoi Rules",
      summary:
        "Japanese companies converting MUFG, SMBC, or Mizuho bank PDFs into freee or 弥生会計 (Yayoi) must satisfy both the Personal Information Protection Act (APPI / 個人情報保護法) and Japan's Electronic Book Preservation Act (電子帳簿保存法) governing electronic financial statements.",
      rules: [
        { code: "電帳法 7年", title: "Original Electronic Statement Retention", detail: "Keep the original bank-issued PDF electronically with searchable date/amount/counterparty metadata; CSV files supplement bookkeeping import." },
        { code: "UTF-8 BOM", title: "Mojibake-Free freee & 弥生会計 CSV", detail: "Exports UTF-8 with BOM and clean Japanese descriptions so Excel, freee, and Yayoi Kaikei import Kanji/Katakana without garbled text." },
        { code: "JPY Math", title: "Zero-Decimal Yen Running Balance Check", detail: "Reconciles 繰越残高 + 入金額 − 出金額 = 残高 row by row to catch multi-page PDF breaks automatically." },
        { code: "APPI Local", title: "Zero-Upload Browser Processing", detail: "Account numbers, Furikomi counterparties, and payroll transfers stay strictly inside local browser memory." },
      ],
      retentionLaw: "7 years statutory retention (up to 10 years for corporations carrying forward tax losses under 法人税法 / 電子帳簿保存法).",
      importSchema: "Japan freee CSV + 弥生会計 (Yayoi) journal CSV + UTF-8 BOM Excel (.xlsx).",
      privacyPosture: "Zero-upload local parsing complies with APPI corporate data-governance rules.",
    };
  }

  if (
    s.includes("ofx") ||
    s.includes("itau") ||
    s.includes("bradesco") ||
    s.includes("nubank") ||
    c.includes("brazil")
  ) {
    return {
      jurisdiction: "Brazil (BR) — LGPD & FEBRABAN OFX",
      statuteBadge: "LGPD (Lei 13.709/2018) · OFX 2.2 · SPED",
      heading: "Brazilian LGPD Privacy & FEBRABAN OFX / Conta Azul Import Rules",
      summary:
        "Brazilian accountants importing Itaú, Bradesco, and Nubank PDF extratos into Conta Azul, Omie, Bling, or Domínio must protect client CPF/CNPJ financial records under LGPD (Lei nº 13.709/2018) while normalizing Brazilian R$ comma decimals into clean OFX 2.2 XML.",
      rules: [
        { code: "LGPD Art. 46", title: "Local-Only Extrato Processing", detail: "Bank PDFs containing PIX keys, CPF/CNPJ numbers, and account balances stay inside browser RAM with 0 bytes uploaded." },
        { code: "OFX 2.2", title: "FEBRABAN-Compatible OFX XML", detail: "Generates clean <STMTTRN> blocks with ISO dates, unique FITID keys, and normalized dot-decimal values for Conta Azul & Omie." },
        { code: "R$ Comma", title: "Brazilian Currency & PIX Sign Normalization", detail: "Converts '1.250,90 D/C' and PIX debit/credit columns cleanly without breaking decimal places." },
        { code: "SPED 5 Anos", title: "Original PDF Archival & Conciliação", detail: "Balance-verified export accelerates conciliação bancária while preserving original bank PDFs for Receita Federal 5-year review." },
      ],
      retentionLaw: "5 years statutory fiscal retention (CTN Art. 173 / SPED ECD) for bank statements and accounting reconciliations.",
      importSchema: "OFX 2.2 (.ofx) for Conta Azul, Omie, Bling, Nibo + Excel (.xlsx) & UTF-8 BOM CSV.",
      privacyPosture: "Zero-upload processing aligns with LGPD data-minimization and technical security principles.",
    };
  }

  if (
    s.includes("xero") ||
    s.includes("barclays") ||
    s.includes("hsbc") ||
    s.includes("revolut") ||
    s.includes("wise") ||
    c.includes("uk") ||
    c.includes("united kingdom")
  ) {
    return {
      jurisdiction: "United Kingdom (UK) & Multi-Currency Fintech",
      statuteBadge: "UK GDPR · HMRC MTD · Xero Bank CSV",
      heading: "UK GDPR Zero-Upload, HMRC Making Tax Digital & Xero Import Compliance",
      summary:
        "UK accountants and multi-currency Revolut/Wise businesses reconciling Barclays, HSBC, or fintech PDFs for HMRC Making Tax Digital (MTD) require verifiable digital links, exact GBP/EUR/USD sign integrity, and UK GDPR data-minimization.",
      rules: [
        { code: "UK GDPR", title: "Zero-Upload Client Statement Privacy", detail: "Account sort codes, account numbers, and customer payment references remain strictly on your local device." },
        { code: "HMRC MTD", title: "Digital Link & Running-Balance Proof", detail: "Automated Opening + Money In − Money Out = Closing verification eliminates manual copy-paste transcription breaks." },
        { code: "Xero CSV", title: "Exact Xero Column Header Spec", detail: "Outputs *Date, *Amount, Payee, Description, Reference, Check Number ready for direct Xero statement import." },
        { code: "Multi-FX", title: "GBP / EUR / USD Currency Preservation", detail: "Preserves exact statement currency and decimal precision for Revolut, Wise, and international HSBC accounts." },
      ],
      retentionLaw: "6 years mandatory HMRC record retention (Companies Act 2006 & HMRC MTD VAT/ITSA rules).",
      importSchema: "Xero Bank Statement CSV + Excel (.xlsx) + QuickBooks CSV + SWIFT MT940.",
      privacyPosture: "Browser-local pdfjs-dist extraction ensures zero third-party sub-processor transfer under UK GDPR.",
    };
  }

  return {
    jurisdiction: "United States (US) & Global Bookkeeping",
    statuteBadge: "GLBA / CCPA Local-Only · IRS Pub. 583 · QBO / Excel",
    heading: "US Financial Privacy (GLBA/CCPA), IRS Recordkeeping & QuickBooks Spec",
    summary:
      "CPAs, bookkeepers, and SMB owners converting Chase, Bank of America, Wells Fargo, or international PDF statements into Excel or QuickBooks must safeguard client financial records under GLBA/CCPA confidentiality standards while guaranteeing mathematically reconciled transaction totals.",
    rules: [
      { code: "GLBA / CCPA", title: "Zero-Upload Client Confidentiality", detail: "Classic 100% Offline Mode parses bank statements strictly in browser RAM — 0 bytes sent to external servers." },
      { code: "QBO / CSV", title: "QuickBooks 3-Column CSV & Web Connect .QBO", detail: "Outputs MM/DD/YYYY dates, clean single signed Amount column, and structured .qbo XML for QuickBooks Online & Desktop." },
      { code: "Math Δ 0.00", title: "Beginning-to-Ending Balance Verification", detail: "Checks Beginning Balance + Deposits − Withdrawals = Ending Balance and flags any row discrepancy in amber." },
      { code: "IRS Pub. 583", title: "Audit-Ready Bookkeeping Trail", detail: "Pair reconciled Excel/QBO imports with archived original bank PDFs to support IRS 3–7 year tax audit substantiation." },
    ],
    retentionLaw: "3–7 years under IRS Publication 583 (3 years general, 6 years substantial understatement, 7 years bad-debt/worthless securities).",
    importSchema: "Genuine OOXML Excel (.xlsx) + QuickBooks CSV / .QBO + Xero CSV + DATEV / FEC / freee / OFX.",
    privacyPosture: "Zero-upload local extraction in Classic Mode; local IBAN/account-ID redaction shield in AI Smart Mode.",
  };
}
