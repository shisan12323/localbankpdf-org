"use client";

import { useState } from "react";
import { HelpCircle, Mail, MessageSquare, ShieldCheck, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const QUICK_ANSWERS: Array<{ q: string; a: string }> = [
  {
    q: "Are my bank statements uploaded to a cloud server?",
    a: "For digital bank PDFs, ZERO bytes leave your computer — pdf.js parses coordinates and reconciles running balances locally in browser RAM. For scanned image-only PDFs, you can optionally click our 1-click Built-In Vision OCR button.",
  },
  {
    q: "Can LocalBankPDF convert scanned / paper-photo bank statements?",
    a: "Yes! When you drop a scanned PDF without a text layer, LocalBankPDF automatically renders the pages and offers a 1-click Built-In Vision OCR button, then runs our Δ 0.00 Running-Balance math check on every extracted row.",
  },
  {
    q: "Is this a recurring monthly subscription?",
    a: "Never. Every pack starts at $19 one-time for 100 statement pages that never expire and never auto-renew.",
  },
  {
    q: "What if my bank's layout doesn't parse cleanly?",
    a: "Test any statement free with the full Δ 0.00 math preview and 3-row sample download first. Plus, every pack has a 7-Day 100% Money-Back Guarantee — email support@localbankpdf.org anytime.",
  },
];

export function LiveSupportWidget() {
  const [open, setOpen] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(0);
  const [note, setNote] = useState("");

  const mailHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent("LocalBankPDF Statement Support")}&body=${encodeURIComponent(
    note.trim() || "Hi LocalBankPDF team, I have a question about converting my bank statement:"
  )}`;

  return (
    <div className="lb-support-root">
      {open && (
        <div className="lb-support-drawer" role="dialog" aria-label="LocalBankPDF Help and Support">
          <div className="lb-support-head">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: 14.5 }}>
                <span className="lb-online-dot" aria-hidden="true" />
                <span>LocalBankPDF Concierge</span>
              </div>
              <div style={{ fontSize: 12, color: "#a7f3d0" }}>Instant answers · 7-Day Money-Back Guarantee</div>
            </div>
            <button type="button" className="lb-support-close" aria-label="Close support panel" onClick={() => setOpen(false)}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="lb-support-body">
            <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
              Quick Answers
            </div>
            <div style={{ display: "grid", gap: 6, marginBottom: 14 }}>
              {QUICK_ANSWERS.map((item, i) => {
                const active = selectedIdx === i;
                return (
                  <div key={item.q} className="lb-support-qa">
                    <button type="button" className="lb-support-q" onClick={() => setSelectedIdx(active ? null : i)}>
                      <HelpCircle size={14} aria-hidden="true" style={{ flexShrink: 0, color: "#047857" }} />
                      <span>{item.q}</span>
                    </button>
                    {active && <p className="lb-support-a">{item.a}</p>}
                  </div>
                );
              })}
            </div>

            <div className="lb-support-compose">
              <label htmlFor="lb-support-note" style={{ fontSize: 12, fontWeight: 700, color: "#09110e", display: "block", marginBottom: 6 }}>
                Ask about a specific bank layout or order ID:
              </label>
              <textarea
                id="lb-support-note"
                rows={2}
                className="lb-input"
                style={{ fontSize: 13, minHeight: 56 }}
                placeholder="Tell us your bank name, target format (DATEV/QBO/Xero), or order ID..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <a href={mailHref} className="lb-btn-primary" style={{ width: "100%", marginTop: 8, textDecoration: "none", fontSize: 13 }}>
                <Mail size={14} aria-hidden="true" />
                <span>Email Support ({SITE_CONFIG.contactEmail})</span>
              </a>
            </div>

            <div style={{ marginTop: 10, fontSize: 11.5, color: "#64748b", display: "flex", alignItems: "center", gap: 5 }}>
              <ShieldCheck size={13} color="#047857" aria-hidden="true" />
              <span>Independent accounting utility · Not affiliated with any bank, HMRC, IRS, or DATEV.</span>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        className="lb-support-fab"
        aria-label={open ? "Close help widget" : "Open help and support"}
        onClick={() => setOpen((v) => !v)}
      >
        <MessageSquare size={18} aria-hidden="true" />
        <span>{open ? "Close Help" : "Help & Support"}</span>
      </button>
    </div>
  );
}
