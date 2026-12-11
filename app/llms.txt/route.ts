import { CONVERTER_PRESETS } from "@/lib/converter-presets";
import { EU_LOCALIZED_CONVERTERS } from "@/lib/eu-localized-converters";
import { SUPPORTED_LOCALES } from "@/lib/i18n";
import { SITE_CONFIG } from "@/lib/site-config";

export async function GET() {
  const base = SITE_CONFIG.baseUrl;
  const lines = [
    `# ${SITE_CONFIG.brandName} (${SITE_CONFIG.domain})`,
    "",
    "> 100% client-side local bank statement PDF converter to Excel (.xlsx), CSV, QuickBooks CSV/QBO/IIF, Quicken QFX/QIF, Xero CSV, TallyPrime XML, UK HMRC MTD CSV, US IRS Schedule C CSV, German DATEV EXTF, SWIFT MT940 (.sta), French FEC, Japanese freee & Yayoi CSV, and OFX 2.2 with automatic running-balance verification and zero server upload.",
    "",
    "## Core & 13 Native Locale Pages",
    ...SUPPORTED_LOCALES.map((loc) => `- ${loc.nativeName} (${loc.label}): ${base}${loc.href}`),
    `- Converters Directory: ${base}/converters`,
    `- Credit Packs Pricing: ${base}/pricing`,
    `- Security & Zero-Upload Architecture: ${base}/about`,
    `- Contact: ${base}/contact`,
    "",
    `## ${EU_LOCALIZED_CONVERTERS.length} Europe & Nordic Native Bank Statement Converters`,
    ...EU_LOCALIZED_CONVERTERS.map(
      (item) =>
        `- [${item.locale.toUpperCase()}] ${item.h1} (${item.countryName}, ${item.currency} · ${item.formatsHighlight}): ${base}/${item.locale}/${item.slug}`
    ),
    "",
    `## ${CONVERTER_PRESETS.length} Bank & Accounting Format Converters`,
    ...CONVERTER_PRESETS.map(
      (p) => `- ${p.bankName} (${p.country}, ${p.currency}): ${base}/converters/${p.slug}`
    ),
    "",
    "## Policies",
    `- Privacy Policy: ${base}/privacy`,
    `- Terms of Service: ${base}/terms`,
    `- Refund Policy: ${base}/refund-policy`,
    `- Cookie Policy: ${base}/cookie-policy`,
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
