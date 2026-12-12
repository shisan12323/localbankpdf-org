"use client";

import { useState } from "react";
import { CheckCircle2, CreditCard } from "lucide-react";
import { CREDIT_PACKS, type CreditPack } from "@/lib/site-config";
import { getAttribution, trackFunnelEvent } from "@/lib/tracking";

export function PricingPacksClient() {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function startCheckout(pack: CreditPack) {
    setLoadingId(pack.id);
    setFeedback(null);
    trackFunnelEvent("begin_checkout", { pack_id: pack.id, value: pack.priceUsd, currency: "USD" });
    try {
      const res = await fetch("/api/credits/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packId: pack.id,
          returnTo: window.location.pathname || "/pricing",
          attribution: getAttribution(),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        checkoutUrl?: string | null;
        orderId?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setFeedback({ type: "err", text: data.error || "Unable to initiate checkout." });
        return;
      }
      window.dispatchEvent(new Event("lb-auth-updated"));
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      setFeedback({
        type: "ok",
        text: data.message || `Order ${data.orderId} initialized for ${pack.name}.`,
      });
    } catch {
      setFeedback({ type: "err", text: "Network error while contacting checkout endpoint." });
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div>
      {feedback ? (
        <div className={feedback.type === "ok" ? "lb-notice" : "lb-error"} style={{ marginBottom: 18 }}>
          {feedback.text}
        </div>
      ) : null}

      <div className="lb-grid-3">
        {CREDIT_PACKS.map((pack) => {
          const featured = pack.id === "bookkeeper_200";
          return (
            <article
              key={pack.id}
              className={`lb-price-card ${featured ? "lb-price-card-featured" : ""}`}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>{pack.name}</h2>
                {pack.badge ? <span className="lb-badge-ok">{pack.badge}</span> : null}
              </div>

              <div>
                <div className="lb-price-tag">${pack.priceUsd}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--lb-emerald-dark)" }}>
                  One-time payment · {pack.pages} statement pages
                </div>
              </div>

              <p style={{ margin: 0, fontSize: 14, color: "var(--lb-ink-muted)" }}>{pack.summary}</p>

              <ul className="lb-check-list">
                {pack.features.map((feat) => (
                  <li key={feat} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <CheckCircle2 size={16} color="#047857" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: "auto", paddingTop: 8 }}>
                <button
                  type="button"
                  className={featured ? "lb-btn-primary" : "lb-btn-secondary"}
                  style={{ width: "100%" }}
                  disabled={loadingId === pack.id}
                  onClick={() => void startCheckout(pack)}
                >
                  <CreditCard size={16} />
                  <span>
                    {loadingId === pack.id ? "Opening Checkout..." : `Buy ${pack.name} ($${pack.priceUsd})`}
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function DirectCheckoutButton({
  packId,
  priceUsd,
  label,
  primary = true,
}: {
  packId: string;
  priceUsd: number;
  label: string;
  primary?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const handleClick = async () => {
    setBusy(true);
    setErr(null);
    trackFunnelEvent("begin_checkout", { pack_id: packId, value: priceUsd, currency: "USD" });
    try {
      const res = await fetch("/api/credits/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packId,
          returnTo: window.location.pathname || "/pricing",
          attribution: getAttribution(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        checkoutUrl?: string | null;
        error?: string;
      };
      if (!res.ok || !data.checkoutUrl) {
        setErr(data.error || "Unable to open checkout. Please retry.");
        return;
      }
      window.dispatchEvent(new Event("lb-auth-updated"));
      window.location.href = data.checkoutUrl;
    } catch {
      setErr("Network error while opening checkout.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ marginTop: "auto", width: "100%" }}>
      <button
        type="button"
        onClick={() => void handleClick()}
        disabled={busy}
        style={{
          width: "100%",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 44,
          borderRadius: 10,
          border: primary ? "none" : "1px solid #cbd5e1",
          background: primary ? "#047857" : "#f8fafc",
          color: primary ? "#fff" : "#0f172a",
          fontWeight: 700,
          fontSize: 14,
          cursor: "pointer",
        }}
      >
        <span>{busy ? "Opening Checkout..." : label}</span>
      </button>
      {err && <div style={{ fontSize: 12, color: "#b91c1c", marginTop: 6 }}>{err}</div>}
    </div>
  );
}
