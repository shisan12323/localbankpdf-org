"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Play, ShieldCheck, Star, X } from "lucide-react";

const LB_CRO_LOCALE: Record<
  string,
  {
    zeroUpload: string;
    ocr: string;
    ocrSub: string;
    guarantee: string;
    guaranteeSub: string;
    oneTime: string;
    oneTimeSub: string;
    demoPill: string;
    draftUnlock: string;
    tryAbove: string;
    seePacks: string;
    whySwitch: string;
    compareTitle: string;
  }
> = {
  de: { zeroUpload: "0 Bytes hochgeladen", ocr: "Integriertes Vision-OCR", ocrSub: "Verarbeitet auch gescannte PDFs", guarantee: "7-Tage-Garantie", guaranteeSub: "Δ 0,00 mathematisch geprüft", oneTime: "$19 einmalig (100 Seiten)", oneTimeSub: "Ohne Monatsabo", demoPill: "Live-Produktdemo (Ohne Anmeldung)", draftUnlock: "3 Gratis-Zeilen → $19 Vollversion", tryAbove: "Konverter oben gratis testen oder dauerhafte Seiten-Credits sichern:", seePacks: "Einmal-Pakete ab $19 ansehen", whySwitch: "Warum Buchhalter auf Einmalzahlung umsteigen", compareTitle: "LocalBankPDF ($19 einmalig) vs. Cloud-Monatsabos" },
  fr: { zeroUpload: "0 octet envoyé", ocr: "OCR Vision intégré", ocrSub: "Gère aussi les PDF scannés", guarantee: "Garantie 7 jours", guaranteeSub: "Vérification solde Δ 0,00", oneTime: "19 $ une fois (100 pages)", oneTimeSub: "Sans abonnement mensuel", demoPill: "Démo produit en direct (Sans compte)", draftUnlock: "3 lignes gratuites → 19 $ complet", tryAbove: "Testez le convertisseur ci-dessus gratuitement ou prenez des crédits permanents :", seePacks: "Voir les packs dès 19 $", whySwitch: "Pourquoi les cabinets choisissent l'achat unique", compareTitle: "LocalBankPDF (19 $ unique) vs Convertisseurs Cloud Mensuels" },
  sv: { zeroUpload: "0 byte uppladdade", ocr: "Inbyggd Vision-OCR", ocrSub: "Klarar även skannade PDF-filer", guarantee: "7 dagars garanti", guaranteeSub: "Δ 0,00 saldokontroll", oneTime: "$19 engångsköp (100 sidor)", oneTimeSub: "Utan månadsabonnemang", demoPill: "Live-demo (Ingen registrering)", draftUnlock: "3 gratis rader → $19 full export", tryAbove: "Testa konverteraren ovan gratis eller köp permanenta sidkrediter:", seePacks: "Se engångspaket från $19", whySwitch: "Därför byter ekonomer till engångsköp", compareTitle: "LocalBankPDF ($19 engångsköp) vs Molnabonnemang" },
  nl: { zeroUpload: "0 bytes geüpload", ocr: "Ingebouwde Vision-OCR", ocrSub: "Verwerkt ook gescande PDF's", guarantee: "7 dagen garantie", guaranteeSub: "Δ 0,00 saldocontrole", oneTime: "$19 eenmalig (100 pagina's)", oneTimeSub: "Geen maandelijks abonnement", demoPill: "Live productdemo (Geen account)", draftUnlock: "3 gratis regels → $19 volledig", tryAbove: "Test de converter hierboven gratis of koop eenmalige pagina-credits:", seePacks: "Bekijk pakketten vanaf $19", whySwitch: "Waarom boekhouders kiezen voor eenmalig", compareTitle: "LocalBankPDF ($19 eenmalig) vs Maandelijkse Cloud-SaaS" },
  nb: { zeroUpload: "0 byte lastet opp", ocr: "Innebygd Vision-OCR", ocrSub: "Håndterer også skannede PDF-er", guarantee: "7 dagers garanti", guaranteeSub: "Δ 0,00 saldokontroll", oneTime: "$19 engangs (100 sider)", oneTimeSub: "Ingen månedsabonnement", demoPill: "Live produktdemo (Uten innlogging)", draftUnlock: "3 gratis linjer → $19 full eksport", tryAbove: "Prøv konvertereren gratis over eller kjøp varige sidekreditter:", seePacks: "Se engangspakker fra $19", whySwitch: "Hvorfor regnskapsførere velger engangskjøp", compareTitle: "LocalBankPDF ($19 engangs) vs Månedlige Skytjenester" },
  fi: { zeroUpload: "0 tavua ladattu", ocr: "Sisäänrakennettu Vision-OCR", ocrSub: "Tukee myös skannattuja PDF-tiedostoja", guarantee: "7 päivän takuu", guaranteeSub: "Δ 0,00 saldotarkistus", oneTime: "$19 kertaostos (100 sivua)", oneTimeSub: "Ei kuukausitilausta", demoPill: "Live-demo (Ei rekisteröitymistä)", draftUnlock: "3 ilmaista riviä → $19 täysi vienti", tryAbove: "Testaa muunninta ilmaiseksi yllä tai hanki pysyvät sivukrediitit:", seePacks: "Katso paketit alk. $19", whySwitch: "Miksi kirjanpitäjät valitsevat kertamaksun", compareTitle: "LocalBankPDF ($19 kertaostos) vs Kuukausimaksulliset pilvipalvelut" },
};

export function SaasConversionShowcase({
  locale = "en",
  privacyBadge,
}: {
  locale?: string;
  privacyBadge?: string;
} = {}) {
  const t = LB_CRO_LOCALE[locale];
  const [ratingStats, setRatingStats] = useState<{ count: number; average: number; showBadge: boolean } | null>(null);
  const [selectedStar, setSelectedStar] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    void fetch("/api/feedback", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { count?: number; average?: number; showBadge?: boolean } | null) => {
        if (d && typeof d.count === "number") {
          setRatingStats({ count: d.count, average: Number(d.average || 0), showBadge: Boolean(d.showBadge) });
        }
      })
      .catch(() => undefined);
  }, []);

  const submitRating = async () => {
    if (selectedStar < 1) return;
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: selectedStar, comment, pagePath: window.location.pathname }),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // Ignore network hiccup
    }
  };

  return (
    <section className="lb-cro-band" aria-label="Live product walkthrough and value comparison">
      <div className="lb-trust-strip">
        <div className="lb-trust-item">
          <ShieldCheck size={15} color="#047857" aria-hidden="true" />
          <span><strong>{t?.zeroUpload || "0 Bytes Uploaded"}</strong> — Local Browser Engine ({privacyBadge || "Zero-Upload"})</span>
        </div>
        <div className="lb-trust-item">
          <ShieldCheck size={15} color="#047857" aria-hidden="true" />
          <span><strong>{t?.ocr || "Built-In Vision OCR"}</strong> — {t?.ocrSub || "Handles Scanned PDFs Too"}</span>
        </div>
        <div className="lb-trust-item">
          <ShieldCheck size={15} color="#047857" aria-hidden="true" />
          <span><strong>{t?.guarantee || "7-Day Guarantee"}</strong> — {t?.guaranteeSub || "Δ 0.00 Math-Verified Audit"}</span>
        </div>
        <div className="lb-trust-item">
          <ShieldCheck size={15} color="#047857" aria-hidden="true" />
          <span><strong>{t?.oneTime || "$19 Once (100 Pages)"}</strong> — {t?.oneTimeSub || "Beats $29–$111/mo Plans"}</span>
        </div>
      </div>

      <div className="lb-cro-grid">
        {/* Left: Real Recorded Looping Product Walkthrough */}
        <div className="lb-demo-card">
          <div className="lb-demo-head">
            <span className="beh-live-pill"><Play size={11} aria-hidden="true" /> {t?.demoPill || "Live Product Demo (No Signup Needed)"}</span>
            <span style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>{t?.draftUnlock || "Free 3 Rows → $19 Clean Unlock"}</span>
          </div>
          <figure className="beh-demo-video-frame" style={{ margin: "10px 0 12px" }}>
            <img
              src="/demo/walkthrough.webp"
              alt="Live 3-Step Walkthrough · Drop Bank PDF → Δ 0.00 Audit → Unlock Full Excel & Accounting Export"
              width={880}
              height={564}
              loading="lazy"
            />
            <figcaption className="beh-demo-caption">Live 3-Step Walkthrough · Drop Bank PDF → Δ 0.00 Audit → Unlock Full Excel &amp; Accounting Export</figcaption>
          </figure>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12.5, color: "#475569", fontWeight: 600 }}>
              {t?.tryAbove || "Try the live workbench above free, or grab permanent one-time credits:"}
            </span>
            <Link href="/pricing" className="beh-inline-cta">
              <span>{t?.seePacks || "See $19 One-Time Packs"}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: One-Time Buyout vs. Monthly Competitor Comparison */}
        <div className="lb-compare-card">
          <div className="lb-demo-head">
            <span className="beh-save-pill">{t?.whySwitch || "Why Teams Switch to One-Time"}</span>
            <span style={{ fontSize: 12, color: "#047857", fontWeight: 800 }}>Save $340–$1,200/year</span>
          </div>
          <h3 style={{ margin: "8px 0 12px", fontSize: "1.12rem", fontWeight: 800 }}>
            {t?.compareTitle || "LocalBankPDF ($19 Once) vs. Monthly Cloud Statement Converters"}
          </h3>
          <div className="lb-compare-table">
            <div className="lb-compare-row lb-compare-header">
              <span>Feature</span>
              <span>LocalBankPDF ($19 Once)</span>
              <span>Cloud SaaS ($29–$111/mo)</span>
            </div>
            <div className="lb-compare-row">
              <span>Cost & Expiry</span>
              <span className="lb-ok"><Check size={14} aria-hidden="true" /> 100 pages forever ($19 one-time)</span>
              <span className="lb-no"><X size={14} aria-hidden="true" /> Unused monthly pages expire</span>
            </div>
            <div className="lb-compare-row">
              <span>Client Privacy (GDPR)</span>
              <span className="lb-ok"><Check size={14} aria-hidden="true" /> 0 bytes uploaded for native PDFs</span>
              <span className="lb-no"><X size={14} aria-hidden="true" /> Uploaded to cloud servers</span>
            </div>
            <div className="lb-compare-row">
              <span>Math Accuracy Proof</span>
              <span className="lb-ok"><Check size={14} aria-hidden="true" /> Row-by-row Δ 0.00 balance audit</span>
              <span className="lb-no"><X size={14} aria-hidden="true" /> Silent OCR / column shifts</span>
            </div>
            <div className="lb-compare-row">
              <span>Accounting Schemas</span>
              <span className="lb-ok"><Check size={14} aria-hidden="true" /> 14 native ledgers + Vision OCR</span>
              <span className="lb-no"><X size={14} aria-hidden="true" /> Basic CSV/Excel only</span>
            </div>
          </div>
        </div>
      </div>

      {/* Honest Verified Exporter Feedback Strip (Zero Fake Stars — Only Displays Score After Real Ratings) */}
      <div className="beh-rating-bar">
        <div className="beh-rating-info">
          <ShieldCheck size={16} color="#047857" aria-hidden="true" />
          {ratingStats?.showBadge ? (
            <span>
              <strong>{ratingStats.average} / 5.0</strong> from <strong>{ratingStats.count}</strong> verified user ratings · 7-Day 100% Refund Guarantee
            </span>
          ) : (
            <span>
              <strong>Transparent Verified Feedback</strong> — Rate your export accuracy after trying the studio (zero fabricated reviews).
            </span>
          )}
        </div>
        {submitted ? (
          <span className="beh-rating-thanks">✓ Thank you! Your verified rating has been recorded.</span>
        ) : (
          <div className="beh-rating-controls">
            <div className="beh-stars" role="radiogroup" aria-label="Rate your experience from 1 to 5 stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} out of 5`}
                  className={`beh-star-btn ${selectedStar >= star ? "beh-star-on" : ""}`}
                  onClick={() => setSelectedStar(star)}
                >
                  <Star size={15} fill={selectedStar >= star ? "#f59e0b" : "none"} color={selectedStar >= star ? "#f59e0b" : "#94a3b8"} />
                </button>
              ))}
            </div>
            {selectedStar > 0 && (
              <>
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Optional 1-line note..."
                  className="beh-rating-input"
                  maxLength={180}
                />
                <button type="button" className="beh-rating-submit" onClick={() => void submitRating()}>
                  Submit
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
