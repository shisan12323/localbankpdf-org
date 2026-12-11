"use client";

import { useEffect, useState } from "react";
import { Check, Lock, ShieldCheck, Sparkles, X } from "lucide-react";
import { CREDIT_PACKS, SITE_CONFIG, type CreditPack } from "@/lib/site-config";
import { getAttribution, trackFunnelEvent } from "@/lib/tracking";

interface PaywallModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  deliverableLabel?: string;
  onFallbackSample?: () => void;
  fallbackSampleLabel?: string;
}

export function PaywallModal({
  open,
  onClose,
  title = "Unlock Full Statement Export & Batch Pages",
  deliverableLabel = "Full Uncapped Accounting Export (Excel, CSV, DATEV, QBO, Xero, FEC, Tally, MTD)",
  onFallbackSample,
  fallbackSampleLabel = `Download Free ${SITE_CONFIG.freeRowLimit}-Row Sample First`,
}: PaywallModalProps) {
  const [loadingPack, setLoadingPack] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  const startCheckout = async (pack: CreditPack) => {
    setLoadingPack(pack.id);
    setError(null);
    trackFunnelEvent("begin_checkout", { pack_id: pack.id, value: pack.priceUsd, currency: "USD" });
    try {
      const res = await fetch("/api/credits/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          packId: pack.id,
          returnTo: window.location.pathname,
          attribution: getAttribution(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        checkoutUrl?: string | null;
        error?: string;
        message?: string;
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
      <div className="lb-modal-panel">
        <div className="lb-modal-header">
          <div>
            <span className="lb-modal-eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              <span>ONE-TIME BUYOUT · ZERO SUBSCRIPTION · YOUR PARSED LEDGER IS AUTO-SAVED</span>
            </span>
            <h2 className="lb-modal-title">{title}</h2>
            <p className="lb-modal-sub">
              Ready to download: <strong>{deliverableLabel}</strong>. Pick a permanent page pack — you return directly
              to this exact statement with all rows &amp; Δ 0.00 audit intact.
            </p>
          </div>
          <button type="button" className="lb-modal-close" aria-label="Close upgrade dialog" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {error && (
          <div className="lb-error" style={{ marginBottom: 14 }}>
            <span>{error}</span>
          </div>
        )}

        <div className="lb-modal-pack-grid">
          {CREDIT_PACKS.map((pack) => {
            const popular = pack.id === "bookkeeper_200";
            return (
              <div key={pack.id} className={`lb-modal-pack ${popular ? "lb-modal-pack-popular" : ""}`}>
                <div className="lb-modal-pack-top">
                  <span className="lb-modal-pack-badge">{pack.badge || "Starter Buyout"}</span>
                  <span className="lb-modal-pack-credits">{pack.pages} Pages</span>
                </div>
                <div className="lb-modal-pack-name">{pack.name}</div>
                <div className="lb-modal-pack-price">
                  <strong>${pack.priceUsd}</strong>
                  <span>USD one-time</span>
                </div>
                <ul className="lb-modal-pack-list">
                  {pack.features.slice(0, 3).map((f) => (
                    <li key={f}>
                      <Check size={14} color="#047857" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={popular ? "lb-btn-primary" : "lb-btn-secondary"}
                  style={{ width: "100%", marginTop: "auto" }}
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
          <span>
            <ShieldCheck size={14} color="#047857" aria-hidden="true" /> 7-Day 100% Money-Back Guarantee
          </span>
          <span>· 0 Bytes Uploaded (Native PDFs)</span>
          <span>· Zero Auto-Renewal</span>
          <span>· All 14 Accounting Formats</span>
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
  );
}
