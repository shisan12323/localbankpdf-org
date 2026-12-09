import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookie Policy — LocalBankPDF",
  description: "Cookie Policy for LocalBankPDF explaining strictly necessary HttpOnly session cookies.",
  alternates: { canonical: "/cookie-policy" },
  openGraph: {
    title: "Cookie Policy — LocalBankPDF",
    description: "Strictly necessary session cookie usage on LocalBankPDF.",
    url: "/cookie-policy",
    images: [{ url: "/og/cookie-policy.png", width: 1200, height: 630, alt: "LocalBankPDF Cookie Policy" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/cookie-policy.png"] },
};

export default function CookiePolicyPage() {
  return (
    <div className="lb-container lb-section">
      <h1 className="lb-h1">Cookie Policy</h1>
      <p className="lb-lead">Effective Date: December 2026 · Operator: {SITE_CONFIG.brandName}</p>

      <figure className="lb-visual-frame">
        <img src="/og/cookie-policy.png" alt="LocalBankPDF Cookie Policy and strictly necessary session cookie notice" width={1200} height={630} />
      </figure>

      <div className="lb-card" style={{ display: "grid", gap: 16 }}>
        <section>
          <h2>1. Strictly Necessary Session Cookie</h2>
          <p>
            {SITE_CONFIG.brandName} uses a single HMAC-SHA256 signed HttpOnly cookie
            (<code>lb_session</code>) solely to keep you signed in to your Vault account or Guest
            Vault and display your remaining page credits.
          </p>
        </section>
        <section>
          <h2>2. Zero Third-Party Advertising Trackers</h2>
          <p>
            We do not load third-party ad-retargeting cookies or cross-site behavioral tracking
            pixels inside the bank statement converter workbench.
          </p>
        </section>
        <section>
          <h2>3. Managing Cookies</h2>
          <p>
            You can clear or block cookies in your browser settings at any time. Signing out from
            the Vault Library immediately clears the <code>lb_session</code> cookie. Questions:{" "}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
