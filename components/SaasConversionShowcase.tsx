"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, FileSpreadsheet, Lock, ScanLine, ShieldCheck, X } from "lucide-react";

const DEMO_STEPS = [
  {
    step: "01",
    title: "Drop Native or Scanned Bank Statement PDF",
    badge: "0 Bytes Uploaded + Vision OCR",
    previewTitle: "Vault Parser · Multi-Currency Auto-Detect",
    lines: ["Digital PDFs → 100% Local pdf.js Coordinate Extraction", "Scanned Image PDFs → 1-Click Built-In Vision OCR", "Auto-Detects EU (1.234,56), US/UK (1,234.56) & JPY"],
  },
  {
    step: "02",
    title: "Verify Δ 0.00 Running-Balance Math Audit",
    badge: "Row-by-Row Proof",
    previewTitle: "Reconciliation Audit · 0.00 Discrepancy",
    lines: ["✓ Opening + Credits − Debits = Closing Verified", "✓ Every Mismatched Row Flagged Before Import", "✓ Download Free 3-Row Sample to Verify Columns"],
  },
  {
    step: "03",
    title: "Export Clean Excel, DATEV, QBO, Xero or FEC",
    badge: "One-Time From $19",
    previewTitle: "14 Native Accounting Ledgers Ready",
    lines: ["✓ Excel (.xlsx), CSV, QBO, QFX, QIF, IIF & Xero", "✓ DATEV EXTF, MT940, French FEC, HMRC MTD & Tally", "✓ 100 Permanent Pages for $19 — Never Auto-Renews"],
  },
];

export function SaasConversionShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % DEMO_STEPS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  const current = DEMO_STEPS[active];

  return (
    <section className="lb-cro-band" aria-label="Converter workflow and buyout comparison">
      <div className="lb-trust-strip">
        <div className="lb-trust-item">
          <Lock size={15} color="#047857" aria-hidden="true" />
          <span><strong>0 Bytes Uploaded</strong> — Local Browser Engine (GDPR)</span>
        </div>
        <div className="lb-trust-item">
          <ScanLine size={15} color="#047857" aria-hidden="true" />
          <span><strong>Built-In Vision OCR</strong> — Handles Scanned PDFs Too</span>
        </div>
        <div className="lb-trust-item">
          <ShieldCheck size={15} color="#047857" aria-hidden="true" />
          <span><strong>7-Day Money-Back Guarantee</strong> — Δ 0.00 Verified</span>
        </div>
        <div className="lb-trust-item">
          <FileSpreadsheet size={15} color="#047857" aria-hidden="true" />
          <span><strong>$19 Once (100 Pages)</strong> — Beats $30–$60/mo Plans</span>
        </div>
      </div>

      <div className="lb-cro-grid">
        <div className="lb-demo-card">
          <div className="lb-demo-head">
            <span className="lb-badge-ok">Interactive 3-Step Workflow</span>
            <span style={{ fontSize: 12, color: "#52635c", fontWeight: 600 }}>Free Δ 0.00 Preview → Full Export</span>
          </div>
          <div className="lb-demo-tabs" role="tablist">
            {DEMO_STEPS.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                role="tab"
                aria-selected={active === idx}
                className={`lb-demo-tab ${active === idx ? "lb-demo-tab-active" : ""}`}
                onClick={() => setActive(idx)}
              >
                <span className="lb-demo-num">{s.step}</span>
                <span>{s.title}</span>
              </button>
            ))}
          </div>
          <div className="lb-demo-screen">
            <div className="lb-demo-screen-bar">
              <span className="lb-demo-dot" />
              <span className="lb-demo-dot" />
              <span className="lb-demo-dot" />
              <span style={{ marginLeft: 8, fontSize: 12, fontWeight: 700, color: "#ecfdf5" }}>{current.previewTitle}</span>
              <span className="lb-demo-pill">{current.badge}</span>
            </div>
            <div className="lb-demo-lines">
              {current.lines.map((line) => (
                <div key={line} className="lb-demo-line">
                  <CheckCircle2 size={14} color="#34d399" aria-hidden="true" style={{ flexShrink: 0 }} />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lb-compare-card">
          <div className="lb-demo-head">
            <span className="lb-badge-ok">Why Bookkeepers Switch</span>
            <span style={{ fontSize: 12, color: "#047857", fontWeight: 700 }}>Save $340–$700/year</span>
          </div>
          <h3 style={{ margin: "6px 0 12px", fontSize: 18, fontWeight: 800, fontFamily: "var(--lb-font-display)" }}>
            LocalBankPDF ($19 Once) vs. Monthly Cloud Statement Converters
          </h3>
          <div className="lb-compare-table">
            <div className="lb-compare-row lb-compare-header">
              <span>Capability</span>
              <span>LocalBankPDF ($19 Once)</span>
              <span>Cloud SaaS ($30–$60/mo)</span>
            </div>
            <div className="lb-compare-row">
              <span>Cost &amp; Expiry</span>
              <span className="lb-ok"><Check size={14} aria-hidden="true" /> 100 pages forever ($19)</span>
              <span className="lb-no"><X size={14} aria-hidden="true" /> Expires every month</span>
            </div>
            <div className="lb-compare-row">
              <span>Client Privacy (GDPR)</span>
              <span className="lb-ok"><Check size={14} aria-hidden="true" /> 0 bytes uploaded locally</span>
              <span className="lb-no"><X size={14} aria-hidden="true" /> Uploaded to cloud servers</span>
            </div>
            <div className="lb-compare-row">
              <span>Math Verification</span>
              <span className="lb-ok"><Check size={14} aria-hidden="true" /> Built-in Δ 0.00 audit</span>
              <span className="lb-no"><X size={14} aria-hidden="true" /> Silent OCR errors</span>
            </div>
            <div className="lb-compare-row">
              <span>Accounting Formats</span>
              <span className="lb-ok"><Check size={14} aria-hidden="true" /> 14 native ledgers + OCR</span>
              <span className="lb-no"><X size={14} aria-hidden="true" /> Basic CSV/Excel only</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
