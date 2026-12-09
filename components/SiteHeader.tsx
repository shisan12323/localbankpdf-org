"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShieldCheck, Wallet } from "lucide-react";
import { SUPPORTED_LOCALES, type SupportedLocale } from "@/lib/i18n";

interface HeaderUser {
  id: string;
  displayName: string;
  credits: number;
  isGuest: boolean;
}

export function SiteHeader({ activeLocale = "en" }: { activeLocale?: SupportedLocale }) {
  const [user, setUser] = useState<HeaderUser | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { user?: HeaderUser | null } | null) => {
        if (mounted && data?.user) {
          setUser(data.user);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <header className="lb-header">
      <div className="lb-container lb-header-inner">
        <Link href="/" className="lb-brand">
          <img src="/icon.svg" alt="LocalBankPDF" width={30} height={30} />
          <span>LocalBankPDF</span>
          <span className="lb-brand-badge">0-UPLOAD</span>
        </Link>

        <nav className="lb-nav" aria-label="Primary navigation">
          <details style={{ position: "relative" }}>
            <summary
              className="lb-nav-link"
              style={{ listStyle: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}
            >
              <span>Bank Formats ▾</span>
            </summary>
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                marginTop: 8,
                minWidth: 280,
                background: "#ffffff",
                border: "1px solid #cbd5e1",
                borderRadius: 12,
                padding: 8,
                boxShadow: "0 14px 36px rgba(17,24,21,0.16)",
                zIndex: 60,
                display: "grid",
                gap: 2,
              }}
            >
              {[
                ["/converters/bank-statement-pdf-to-excel", "Bank Statement PDF to Excel"],
                ["/converters/pdf-to-datev-extf-converter", "PDF to DATEV EXTF (Germany)"],
                ["/converters/pdf-to-mt940-sta-converter", "PDF to MT940 (.sta) SWIFT"],
                ["/converters/pdf-to-french-fec-converter", "PDF to French FEC Accounting"],
                ["/converters/pdf-to-freee-yayoi-csv", "PDF to Japan freee & Yayoi CSV"],
                ["/converters/pdf-to-ofx-brazil-converter", "PDF to OFX (Brazil / Global)"],
                ["/converters/sparkasse-kontoauszug-pdf-to-datev", "Sparkasse Kontoauszug to DATEV"],
                ["/converters/chase-bank-statement-pdf-to-excel", "Chase Statement PDF to Excel"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  style={{
                    display: "block",
                    padding: "9px 10px",
                    borderRadius: 8,
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: "#111815",
                    textDecoration: "none",
                  }}
                >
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

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <div className="lb-lang-strip" aria-label="Language switcher">
            {SUPPORTED_LOCALES.map((item) => (
              <Link
                key={item.code}
                href={item.href}
                className={`lb-lang-btn ${activeLocale === item.code ? "lb-lang-btn-active" : ""}`}
                title={item.nativeName}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {user ? (
            <Link href="/library" className="lb-credit-pill">
              <Wallet size={15} />
              <span>{user.credits} Credits</span>
            </Link>
          ) : (
            <Link href="/auth" className="lb-credit-pill">
              <ShieldCheck size={15} />
              <span>Vault Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
