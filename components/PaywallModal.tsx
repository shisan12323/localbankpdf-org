"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, Lock, Mail, ShieldCheck, Sparkles, X } from "lucide-react";
import { CREDIT_PACKS, type CreditPack } from "@/lib/site-config";
import { getAttribution, trackFunnelEvent } from "@/lib/tracking";

export interface PaywallPreviewSummary {
  badge: string;
  headline: string;
  lines: string[];
  blurredLines?: string[];
  watermarkText?: string;
}

interface PaywallModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  deliverableLabel?: string;
  previewImageSrc?: string | null;
  previewSummary?: PaywallPreviewSummary | null;
  onFallbackSample?: () => void;
  fallbackSampleLabel?: string;
}

const EMAIL_STORAGE_KEY = "lb_checkout_email_v1";

export function PaywallModal({
  open,
  onClose,
  title = "Unlock Full Statement Export & Batch Pages",
  deliverableLabel = "Full Reconciled Excel, CSV, DATEV, QBO, Xero & HMRC MTD",
  previewImageSrc,
  previewSummary,
  onFallbackSample,
  fallbackSampleLabel = "Download Free 3-Row Sample First",
}: PaywallModalProps) {
  const [loadingPack, setLoadingPack] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [leadSaved, setLeadSaved] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(EMAIL_STORAGE_KEY);
      if (saved) setEmail(saved);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (open) {
      trackFunnelEvent("paywall_open", { deliverable: deliverableLabel });
    }
  }, [open, deliverableLabel]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const persistLeadEmail = (rawEmail: string, packId: string) => {
    const clean = rawEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) return;
    try {
      window.localStorage.setItem(EMAIL_STORAGE_KEY, clean);
    } catch {
      // Ignore
    }
    void fetch("/api/leads/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: clean,
        packId,
        returnTo: window.location.pathname,
        deliverable: deliverableLabel,
        source: "paywall_modal",
        attribution: getAttribution(),
      }),
    })
      .then((r) => {
        if (r.ok) setLeadSaved(true);
      })
      .catch(() => undefined);
  };

  const startCheckout = async (pack: CreditPack) => {
    setLoadingPack(pack.id);
    setError(null);
    const cleanEmail = email.trim();
    if (cleanEmail) {
      persistLeadEmail(cleanEmail, pack.id);
    }
    trackFunnelEvent("begin_checkout", { pack_id: pack.id, value: pack.priceUsd, currency: "USD" });
    try {
      const res = await fetch("/api/credits/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          packId: pack.id,
          returnTo: window.location.pathname,
          customerEmail: cleanEmail || undefined,
          attribution: getAttribution(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        checkoutUrl?: string;
        error?: string;
        message?: string;
        user?: unknown;
      };
      window.dispatchEvent(new Event("lb-auth-updated"));
      if (!res.ok || !data.checkoutUrl) {
        setError(data.error || data.message || "Unable to open checkout right now. Please retry.");
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setError("Network error while opening checkout. Please check your connection.");
    } finally {
      setLoadingPack(null);
    }
  };

  const summary: PaywallPreviewSummary = previewSummary || {
    badge: "Δ 0.00 MATH-VERIFIED LEDGER",
    headline: "Your Bank Statement Is Reconciled",
    lines: ["✓ All rows verified against running balance (Δ 0.00)", "✓ Native PDFs parsed locally + Built-In Vision OCR", "✓ Instant Export: XLSX, DATEV, FEC, QBO, Xero, MTD"],
    watermarkText: "WATERMARK REMOVED ON UNLOCK",
  };

  return (
    <div
      className="lb-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lb-modal-panel beh-split-modal">
        {/* Goal-Gradient Progress Strip (Step 3 of 3 — 95% Complete) */}
        <div className="beh-progress-strip">
          <div className="beh-progress-steps">
            <span className="beh-step-done"><CheckCircle2 size={13} aria-hidden="true" /> 1. Built Locally</span>
            <span className="beh-step-arrow">→</span>
            <span className="beh-step-done"><CheckCircle2 size={13} aria-hidden="true" /> 2. Verified</span>
            <span className="beh-step-arrow">→</span>
            <span className="beh-step-active"><Lock size={12} aria-hidden="true" /> 3. Unlock Clean Export (95% Done)</span>
          </div>
          <button type="button" className="lb-modal-close" aria-label="Close upgrade dialog" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="beh-split-body">
          {/* LEFT COLUMN: Endowment Effect — Live Visual Proof of User's Completed Work */}
          <aside className="beh-preview-col" aria-label="Finished asset preview">
            <div className="beh-preview-stage">
              <span className="beh-preview-badge">{summary.badge}</span>
              {previewImageSrc ? (
                <div className="beh-preview-img-box">
                  <img src={previewImageSrc} alt="Preview of your prepared asset" />
                  <div className="beh-wm-ribbon">{summary.watermarkText || "WATERMARK REMOVED ON UNLOCK"}</div>
                </div>
              ) : (
                <div className="beh-preview-doc-card">
                  <div className="beh-preview-doc-title">{summary.headline}</div>
                  <div className="beh-preview-doc-lines">
                    {summary.lines.map((line) => (
                      <div key={line} className="beh-preview-line">{line}</div>
                    ))}
                  </div>
                  {summary.blurredLines && summary.blurredLines.length > 0 && (
                    <div className="beh-preview-blur-block" aria-hidden="true">
                      {summary.blurredLines.map((bLine, i) => (
                        <div key={i} className="beh-preview-blur-line">{bLine}</div>
                      ))}
                    </div>
                  )}
                  <div className="beh-wm-ribbon">{summary.watermarkText || "WATERMARK REMOVED ON UNLOCK"}</div>
                </div>
              )}
            </div>

            <div className="beh-draft-guard">
              <strong><Sparkles size={13} aria-hidden="true" /> Your Work Is Auto-Saved</strong>
              <p>
                Ready to download: <b>{deliverableLabel}</b>. After one-time checkout, you return straight back to
                this exact page with your draft intact.
              </p>
            </div>

            <div className="beh-guarantee-box">
              <ShieldCheck size={18} color="#047857" style={{ flexShrink: 0 }} aria-hidden="true" />
              <div>
                <strong>7-Day 100% Money-Back Guarantee</strong>
                <span>Zero recurring subscription. If the clean output doesn&apos;t fit your workflow, email support@localbankpdf.org within 7 days for a full refund.</span>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Price Anchoring + Pre-Checkout Email + 3-Tier Buyout */}
          <div className="beh-pricing-col">
            <div className="beh-anchor-banner">
              <span>Beats DocuClipper ($29–$111/mo) — $19 one-time for 100 permanent pages</span>
            </div>
            <h2 className="lb-modal-title" style={{ marginTop: 8 }}>{title}</h2>

            {error && (
              <div className="beh-modal-error" role="alert">
                <span>{error}</span>
              </div>
            )}

            <div className="beh-email-box">
              <label htmlFor="lb-paywall-email" className="beh-email-label">
                <Mail size={13} aria-hidden="true" />
                <span>Email for receipt &amp; draft backup (optional — pre-fills checkout)</span>
              </label>
              <div className="beh-email-row">
                <input
                  id="lb-paywall-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setLeadSaved(false);
                  }}
                  onBlur={() => {
                    if (email.trim()) persistLeadEmail(email, "bookkeeper_200");
                  }}
                  placeholder="you@company.com"
                  className="beh-email-input"
                  autoComplete="email"
                />
                {leadSaved && <span className="beh-email-saved">✓ Saved</span>}
              </div>
            </div>

            <div className="lb-modal-pack-grid beh-pack-grid-3">
              {CREDIT_PACKS.map((pack) => {
                const popular = pack.id === "bookkeeper_200";
                const count = pack.pages;
                const unitCost = (pack.priceUsd / Math.max(1, count)).toFixed(count >= 100 ? 3 : 2);
                return (
                  <div key={pack.id} className={`lb-modal-pack ${popular ? "lb-modal-pack-popular" : ""}`}>
                    <div className="lb-modal-pack-top">
                      <span className="lb-modal-pack-badge">{popular ? "★ Most Popular" : pack.badge || "One-Time"}</span>
                      <span className="lb-modal-pack-credits">{count} Pages</span>
                    </div>
                    <div className="lb-modal-pack-name">{pack.name}</div>
                    <div className="lb-modal-pack-price">
                      <strong>${pack.priceUsd}</strong>
                      <span>USD once · ${unitCost}/page</span>
                    </div>
                    <ul className="lb-modal-pack-list">
                      {pack.features.slice(0, 3).map((f) => (
                        <li key={f}>
                          <Check size={13} color="#047857" style={{ flexShrink: 0, marginTop: 2 }} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className={`beh-unlock-btn ${popular ? "beh-unlock-btn-popular" : ""}`}
                      disabled={loadingPack !== null}
                      onClick={() => void startCheckout(pack)}
                    >
                      <Lock size={14} aria-hidden="true" />
                      <span>{loadingPack === pack.id ? "Opening Checkout..." : `Unlock Now — $${pack.priceUsd}`}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="lb-modal-trust">
              <span><ShieldCheck size={14} color="#047857" aria-hidden="true" /> Encrypted Checkout (Anyway MoR)</span>
              <span>· Instant Credit Activation</span>
              <span>· Permanent Credits Never Expire</span>
            </div>

            {onFallbackSample && (
              <div className="lb-modal-footer-alt">
                <button
                  type="button"
                  className="lb-modal-link-btn"
                  onClick={() => {
                    onClose();
                    onFallbackSample();
                  }}
                >
                  <span>{fallbackSampleLabel}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
