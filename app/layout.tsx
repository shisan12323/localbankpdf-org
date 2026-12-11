import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import { Inter, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { GoogleTranslateDomGuard } from "@/components/GoogleTranslateDomGuard";
import { ConversionAttributionClient } from "@/components/ConversionAttributionClient";
import { LiveSupportWidget } from "@/components/LiveSupportWidget";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_CONFIG } from "@/lib/site-config";

const lbDisplay = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-lb-display",
  display: "swap",
});

const lbSans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lb-sans",
  display: "swap",
});

const lbMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-lb-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  title: "LocalBankPDF — 100% Local Bank Statement PDF to Excel, CSV, DATEV & QBO",
  description:
    "Convert bank statement PDFs into Excel, CSV, QuickBooks QBO, Xero, DATEV EXTF, MT940, French FEC, freee, Yayoi, and OFX 2.2 locally in your browser with zero server upload.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    siteName: SITE_CONFIG.brandName,
    type: "website",
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "LocalBankPDF Zero-Upload Converter" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/home.png"],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const hdrs = await headers();
  const htmlLang = hdrs.get("x-site-locale") || "en";
  const rawGaId = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "").trim();
  const rawAdsId = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "").trim();
  const gaId = /^(G|AW)-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : "";
  const adsId = /^AW-[0-9]+$/i.test(rawAdsId) ? rawAdsId : "";
  const primaryTagId = gaId || adsId;

  return (
    <html lang={htmlLang} className={`${lbDisplay.variable} ${lbSans.variable} ${lbMono.variable}`}>
      <body>
        {primaryTagId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${primaryTagId}`} strategy="afterInteractive" />
            <Script id="lb-gtag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());${gaId ? ` gtag('config', '${gaId}');` : ""}${adsId ? ` gtag('config', '${adsId}');` : ""}`}
            </Script>
          </>
        ) : null}
        <GoogleTranslateDomGuard />
        <SiteHeader />
        <ConversionAttributionClient />
        <main>{children}</main>
        <SiteFooter />
        <LiveSupportWidget />
      </body>
    </html>
  );
}
