"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Globe, Menu, ShieldCheck, Wallet, X } from "lucide-react";
import { NON_DEFAULT_LOCALES, SUPPORTED_LOCALES, type SupportedLocale } from "@/lib/i18n";

interface HeaderUser {
  id: string;
  displayName: string;
  credits: number;
  isGuest: boolean;
}

const BANK_NAV_LINKS: [string, string][] = [
  ["/converters/bank-statement-pdf-to-excel", "Bank Statement PDF to Excel"],
  ["/converters/uk-hmrc-mtd-bank-statement-to-excel", "UK HMRC MTD Bridging CSV (2026)"],
  ["/converters/us-schedule-c-tax-deduction-csv", "US IRS Schedule C Tax CSV"],
  ["/converters/canada-cra-tax-audit-bank-pdf-to-excel", "Canada CRA CAD PDF to Excel"],
  ["/converters/pdf-to-datev-extf-converter", "PDF to DATEV EXTF (Germany)"],
  ["/converters/pdf-to-mt940-sta-converter", "PDF to MT940 (.sta) SWIFT"],
  ["/converters/pdf-to-french-fec-converter", "PDF to French FEC Accounting"],
  ["/converters/swiss-ubs-postfinance-pdf-to-excel", "Swiss UBS & PostFinance CHF"],
  ["/converters/pdf-to-tally-xml-converter", "PDF to TallyPrime XML"],
  ["/converters/pdf-to-qfx-quicken-converter", "PDF to Quicken QFX"],
  ["/converters/pdf-to-qif-iif-converter", "PDF to QIF & QuickBooks IIF"],
  ["/converters/pdf-to-freee-yayoi-csv", "PDF to Japan freee & Yayoi CSV"],
];

export function SiteHeader({ activeLocale }: { activeLocale?: SupportedLocale }) {
  const pathname = usePathname();
  const [user, setUser] = useState<HeaderUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const firstSeg = (pathname || "/").split("/").filter(Boolean)[0] || "";
  const detectedLocale: SupportedLocale =
    activeLocale ||
    (NON_DEFAULT_LOCALES.includes(firstSeg as Exclude<SupportedLocale, "en">)
      ? (firstSeg as SupportedLocale)
      : "en");
  const activeLocaleMeta =
    SUPPORTED_LOCALES.find((l) => l.code === detectedLocale) || SUPPORTED_LOCALES[0];

  useEffect(() => {
    let mounted = true;
    const loadMe = () => {
      fetch("/api/auth/me", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((data: { user?: HeaderUser | null } | null) => {
          if (mounted && data?.user) {
            setUser(data.user);
          }
        })
        .catch(() => {});
    };
    loadMe();
    window.addEventListener("lb-auth-updated", loadMe);
    return () => {
      mounted = false;
      window.removeEventListener("lb-auth-updated", loadMe);
    };
  }, []);

  return (
    <header className="lb-header">
      <div className="lb-container lb-header-inner">
        <Link href={detectedLocale === "en" ? "/" : `/${detectedLocale}`} className="lb-brand">
          <img src="/icon.svg" alt="LocalBankPDF" width={28} height={28} />
          <span>LocalBankPDF</span>
          <span className="lb-brand-badge lb-desktop-only">0-UPLOAD</span>
        </Link>

        <nav className="lb-nav" aria-label="Primary navigation">
          <details style={{ position: "relative" }}>
            <summary className="lb-nav-link" style={{ listStyle: "none" }}>
              <span>Bank Formats</span>
              <ChevronDown size={14} aria-hidden="true" />
            </summary>
            <div className="lb-dropdown-panel">
              {BANK_NAV_LINKS.map(([href, label]) => (
                <Link key={href} href={href} className="lb-dropdown-item">
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </details>
          <Link href="/pricing" className="lb-nav-link">
            <span>Credit Packs</span>
          </Link>
          <Link href="/library" className="lb-nav-link">
            <span>Vault Library</span>
          </Link>
          <Link href="/about" className="lb-nav-link">
            <span>Security</span>
          </Link>
        </nav>

        <div className="lb-header-actions">
          <details className="lb-desktop-only" style={{ position: "relative" }}>
            <summary
              className="lb-lang-trigger"
              aria-label="Language switcher"
              style={{ listStyle: "none" }}
            >
              <Globe size={14} aria-hidden="true" />
              <span>{activeLocaleMeta.label}</span>
              <ChevronDown size={13} aria-hidden="true" />
            </summary>
            <div className="lb-dropdown-panel lb-lang-dropdown">
              {SUPPORTED_LOCALES.map((item) => (
                <Link
                  key={item.code}
                  href={item.href}
                  className={`lb-dropdown-item lb-lang-dropdown-item ${
                    detectedLocale === item.code ? "lb-lang-dropdown-active" : ""
                  }`}
                  title={item.nativeName}
                >
                  <span className="lb-lang-code">{item.label}</span>
                  <span>{item.nativeName}</span>
                </Link>
              ))}
            </div>
          </details>

          {user ? (
            <Link href="/library" className="lb-credit-pill lb-header-cta">
              <Wallet size={14} />
              <span>{user.credits}</span>
            </Link>
          ) : (
            <Link href="/auth" className="lb-credit-pill lb-header-cta">
              <ShieldCheck size={14} />
              <span>Sign In</span>
            </Link>
          )}

          <button
            type="button"
            className="lb-mobile-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lb-mobile-drawer">
          <div className="lb-container lb-mobile-drawer-inner">
            <div className="lb-mobile-links">
              <Link href="/pricing" className="lb-mobile-link" onClick={() => setMenuOpen(false)}>
                Credit Packs
              </Link>
              <Link href="/library" className="lb-mobile-link" onClick={() => setMenuOpen(false)}>
                Vault Library
              </Link>
              <Link href="/about" className="lb-mobile-link" onClick={() => setMenuOpen(false)}>
                Zero-Upload Security
              </Link>
            </div>
            <div className="lb-mobile-subhead">Accounting &amp; Bank Converters</div>
            <div className="lb-mobile-sublinks">
              {BANK_NAV_LINKS.slice(0, 6).map(([href, label]) => (
                <Link key={href} href={href} className="lb-mobile-sublink" onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              ))}
            </div>
            <div className="lb-mobile-lang-block">
              <span className="lb-mobile-subhead">Languages (13)</span>
              <div className="lb-lang-strip lb-lang-strip-wrap">
                {SUPPORTED_LOCALES.map((item) => (
                  <Link
                    key={item.code}
                    href={item.href}
                    className={`lb-lang-btn ${detectedLocale === item.code ? "lb-lang-btn-active" : ""}`}
                    title={item.nativeName}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
