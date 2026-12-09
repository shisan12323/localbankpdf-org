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
          <Link href="/#converters" className="lb-nav-link">
            Converters
          </Link>
          <Link href="/pricing" className="lb-nav-link">
            Credit Packs
          </Link>
          <Link href="/library" className="lb-nav-link">
            Vault Library
          </Link>
          <Link href="/about" className="lb-nav-link">
            Security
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
