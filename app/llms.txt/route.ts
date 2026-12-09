import { CONVERTER_PRESETS } from "@/lib/converter-presets";
import { SITE_CONFIG } from "@/lib/site-config";

export async function GET() {
  const base = SITE_CONFIG.baseUrl;
  const lines = [
    `# ${SITE_CONFIG.brandName} (${SITE_CONFIG.domain})`,
    "",
    "> 100% client-side local bank statement PDF converter to Excel (.xlsx), CSV, QuickBooks CSV/QBO, Xero CSV, German DATEV EXTF, SWIFT MT940 (.sta), French FEC, Japanese freee & Yayoi CSV, and OFX 2.2 with automatic running-balance verification and zero server upload.",
    "",
    "## Core Pages",
    `- Home: ${base}/`,
    `- German (DE): ${base}/de`,
    `- French (FR): ${base}/fr`,
    `- Japanese (JA): ${base}/ja`,
    `- Spanish (ES): ${base}/es`,
    `- Portuguese (PT): ${base}/pt`,
    `- Credit Packs Pricing: ${base}/pricing`,
    `- Security & Zero-Upload Architecture: ${base}/about`,
    `- Contact: ${base}/contact`,
    "",
    `## 28 Bank & Accounting Format Converters`,
    ...CONVERTER_PRESETS.map(
      (p) => `- ${p.bankName} (${p.country}, ${p.currency}): ${base}/converters/${p.slug}`
    ),
    "",
    `## Policies`,
    `- Privacy Policy: ${base}/privacy`,
    `- Terms of Service: ${base}/terms`,
    `- Refund Policy: ${base}/refund-policy`,
    `- Cookie Policy: ${base}/cookie-policy`,
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
