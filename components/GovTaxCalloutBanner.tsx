import { ShieldCheck } from "lucide-react";

const GOV_PROFILES: Record<
  string,
  {
    bg: string;
    border: string;
    badgeBg: string;
    badgeColor: string;
    badgeText: string;
    headline: string;
    summary: string;
    pills: string[];
  }
> = {
  "uk-hmrc-mtd-bank-statement-to-excel": {
    bg: "linear-gradient(135deg, #0b1b36 0%, #1e3a8a 60%, #0f172a 100%)",
    border: "rgba(96,165,250,0.4)",
    badgeBg: "rgba(59,130,246,0.22)",
    badgeColor: "#bfdbfe",
    badgeText: "UK HMRC · Making Tax Digital (MTD ITSA Mandatory April 2026)",
    headline: "Built for UK Landlords & Sole Traders (>£50k) Filing Quarterly MTD Updates",
    summary:
      "Select 'UK HMRC MTD Bridging CSV' in the workbench below to tag every GBP transaction into official HMRC tax quarters (Q1 6 Apr–5 Jul through Q4 6 Jan–5 Apr) with separated Income and Allowable Expenses — 100% browser-local.",
    pills: ["Auto Q1–Q4 HMRC Tax Quarters", "Income vs. Allowable Expense Split", "Delta 0.00 Balance Proof", "0 Bytes Uploaded (UK GDPR)"],
  },
  "irs-audit-bank-statement-reconstruction": {
    bg: "linear-gradient(135deg, #052e16 0%, #065f46 55%, #0f172a 100%)",
    border: "rgba(52,211,153,0.4)",
    badgeBg: "rgba(16,185,129,0.22)",
    badgeColor: "#a7f3d0",
    badgeText: "US IRS Tax Audit · CPA & Enrolled Agent Reconstruction",
    headline: "Turn 12 Months of Client Bank PDFs into One Math-Verified Audit Ledger",
    summary:
      "Every row is checked against Opening + Deposits − Withdrawals = Ending Balance before export, flagging any discrepancy immediately so CPAs can defend IRS audits and Offers in Compromise with zero manual re-keying.",
    pills: ["Row-by-Row Running Balance Audit", "Multi-Page PDF Coordinate Parser", "Instant Delta Flagging", "Zero Client Data on Cloud Servers"],
  },
  "us-schedule-c-tax-deduction-csv": {
    bg: "linear-gradient(135deg, #1e1b4b 0%, #3730a3 55%, #0f172a 100%)",
    border: "rgba(129,140,248,0.4)",
    badgeBg: "rgba(99,102,241,0.25)",
    badgeColor: "#c7d2fe",
    badgeText: "US IRS Form 1040 · Schedule C Auto-Categorization Engine",
    headline: "Auto-Map Bank & Credit Card PDFs to Official IRS Schedule C Lines",
    summary:
      "Select 'US IRS Schedule C Tax CSV' below to classify merchants automatically into Line 1 (Gross Receipts), Line 8 (Advertising), Line 15 (Insurance), Line 18 (Office), Line 20b (Rent), Line 24a (Travel), Line 25 (Utilities), and Line 27a (Software/Other).",
    pills: ["Official IRS Schedule C Lines", "Formula-Safe Excel & CSV", "Zero Bank Login Required", "Ready for TurboTax / CPA Import"],
  },
  "canada-cra-tax-audit-bank-pdf-to-excel": {
    bg: "linear-gradient(135deg, #2b1014 0%, #991b1b 55%, #111827 100%)",
    border: "rgba(248,113,113,0.4)",
    badgeBg: "rgba(220,38,38,0.24)",
    badgeColor: "#fecaca",
    badgeText: "Canada CRA · 6-Year Audit & GST/HST Input Tax Credit Ready",
    headline: "Built for RBC, TD, Scotiabank, BMO & CIBC Business Statements (CAD)",
    summary:
      "Reconstruct monthly Canadian bank PDFs locally into clean CAD Excel workbooks and QuickBooks Canada CSV/QBO files ready for CRA GST/HST ITC verification and 6-year statutory retention.",
    pills: ["All Big-5 Canadian Banks", "CAD Interac & EFT Parsing", "6-Year CRA Audit Trail", "100% PIPEDA Local Privacy"],
  },
};

export function GovTaxCalloutBanner({ slug }: { slug: string }) {
  const prof = GOV_PROFILES[slug];
  if (!prof) return null;

  return (
    <section
      style={{
        background: prof.bg,
        color: "#ffffff",
        borderRadius: 16,
        padding: "20px 24px",
        marginBottom: 22,
        border: `1px solid ${prof.border}`,
        boxShadow: "0 10px 28px rgba(15,23,42,0.14)",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          background: prof.badgeBg,
          color: prof.badgeColor,
          padding: "4px 12px",
          borderRadius: 999,
          fontSize: 12,
          fontWeight: 700,
          marginBottom: 10,
        }}
      >
        <ShieldCheck size={14} aria-hidden="true" />
        <span>{prof.badgeText}</span>
      </div>
      <h2 style={{ margin: "0 0 8px", fontSize: "1.28rem", fontWeight: 800, color: "#ffffff" }}>
        <span>{prof.headline}</span>
      </h2>
      <p style={{ margin: "0 0 14px", fontSize: "0.92rem", color: "#e2e8f0", lineHeight: 1.6, maxWidth: 860 }}>
        <span>{prof.summary}</span>
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {prof.pills.map((pill) => (
          <span
            key={pill}
            style={{
              fontSize: 12,
              fontWeight: 600,
              padding: "5px 11px",
              borderRadius: 8,
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.18)",
              color: "#f8fafc",
            }}
          >
            {pill}
          </span>
        ))}
      </div>
    </section>
  );
}
