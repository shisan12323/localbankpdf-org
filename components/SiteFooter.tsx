import Link from "next/link";
import { EU_LOCALIZED_CONVERTERS } from "@/lib/eu-localized-converters";
import { SUPPORTED_LOCALES } from "@/lib/i18n";
import { SITE_CONFIG } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="lb-footer">
      <div className="lb-container">
        <div className="lb-footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <img src="/icon.svg" alt="LocalBankPDF" width={28} height={28} />
              <strong style={{ color: "#ffffff", fontSize: 18 }}>{SITE_CONFIG.brandName}</strong>
            </div>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: 1.6 }}>
              100% in-browser local bank statement PDF parser and accounting ledger converter.
              Built for DSGVO, GDPR, AVG, RODO, and LGPD privacy with automatic running-balance verification.
            </p>
            <p style={{ margin: "0 0 8px", fontSize: 13 }}>
              Support: <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a> · 7-Day 100% Money-Back Guarantee
            </p>
            <p style={{ margin: 0, fontSize: 11.5, color: "#8ba69a", lineHeight: 1.5, maxWidth: 340 }}>
              Independent accounting software utility. Not affiliated with or endorsed by Chase, Sparkasse, BNP Paribas,
              Barclays, MUFG, Revolut, DATEV, QuickBooks, Xero, HMRC, or IRS.
            </p>
          </div>

          <div>
            <h3 className="lb-footer-title">Accounting Formats</h3>
            <ul className="lb-footer-links">
              <li><Link href="/converters/bank-statement-pdf-to-excel">PDF to Excel (.xlsx)</Link></li>
              <li><Link href="/converters/pdf-to-datev-extf-converter">PDF to DATEV EXTF</Link></li>
              <li><Link href="/converters/pdf-to-mt940-sta-converter">PDF to SWIFT MT940</Link></li>
              <li><Link href="/converters/pdf-to-french-fec-converter">PDF to French FEC</Link></li>
              <li><Link href="/converters/pdf-to-quickbooks-qbo-csv">PDF to QuickBooks QBO</Link></li>
              <li><Link href="/converters/pdf-to-xero-bank-csv">PDF to Xero CSV</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="lb-footer-title">Bank Presets</h3>
            <ul className="lb-footer-links">
              <li><Link href="/converters/sparkasse-kontoauszug-pdf-to-datev">Sparkasse (DE)</Link></li>
              <li><Link href="/converters/chase-bank-statement-pdf-to-excel">Chase Bank (US)</Link></li>
              <li><Link href="/converters/bnp-paribas-releve-pdf-to-excel">BNP Paribas (FR)</Link></li>
              <li><Link href="/converters/mufg-bank-statement-to-csv">MUFG Bank (JP)</Link></li>
              <li><Link href="/converters/itau-extrato-pdf-to-ofx">Itaú Empresas (BR)</Link></li>
              <li><Link href="/converters/revolut-statement-pdf-to-csv">Revolut Business</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="lb-footer-title">Vault &amp; Legal</h3>
            <ul className="lb-footer-links">
              <li><Link href="/pricing">One-Time Credit Packs</Link></li>
              <li><Link href="/about">Security &amp; Zero-Upload</Link></li>
              <li><Link href="/contact">Contact Support</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
              <li><Link href="/refund-policy">Refund Policy</Link></li>
              <li><Link href="/cookie-policy">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="lb-footer-eu-band">
          <h3 className="lb-footer-title">Europe &amp; Nordic</h3>
          <div className="lb-footer-eu-links">
            {EU_LOCALIZED_CONVERTERS.map((item) => (
              <Link key={`${item.locale}-${item.slug}`} href={`/${item.locale}/${item.slug}`}>
                {item.shortFooterLabel}
              </Link>
            ))}
          </div>
        </div>

        <div className="lb-footer-bottom">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}). All rights reserved.
          </span>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {SUPPORTED_LOCALES.map((loc) => (
              <Link key={loc.code} href={loc.href}>
                {loc.nativeName}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
