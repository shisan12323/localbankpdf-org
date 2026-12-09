import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { GoogleTranslateDomGuard } from "@/components/GoogleTranslateDomGuard";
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
    icon: "/icon.svg",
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lbDisplay.variable} ${lbSans.variable} ${lbMono.variable}`}>
      <body>
        <GoogleTranslateDomGuard />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
