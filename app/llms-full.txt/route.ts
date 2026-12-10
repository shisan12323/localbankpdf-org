import { CONVERTER_PRESETS } from "@/lib/converter-presets";
import { EU_LOCALIZED_CONVERTERS } from "@/lib/eu-localized-converters";
import { CREDIT_PACKS, SITE_CONFIG } from "@/lib/site-config";

export async function GET() {
  const base = SITE_CONFIG.baseUrl;
  const sections: string[] = [
    `# ${SITE_CONFIG.brandName} — Full Product & Converter Specification`,
    "",
    `Domain: ${base}`,
    `Contact: ${SITE_CONFIG.contactEmail}`,
    `Architecture: 100% in-browser local PDF text-coordinate extraction (0 bytes uploaded), DSGVO/GDPR/AVG/RODO/LGPD ready.`,
    `Verification: Running-balance math verification engine checking openingBalance + sum(credits) - sum(debits) vs closingBalance and row-by-row balance delta.`,
    "",
    "## One-Time Credit Packs",
    ...CREDIT_PACKS.map(
      (p) => `- ${p.name}: $${p.priceUsd} USD one-time for ${p.pages} statement pages (${p.summary})`
    ),
    "",
    "## 10 Europe & Nordic Native Localized Converters",
    ...EU_LOCALIZED_CONVERTERS.flatMap((item) => [
      `### [${item.locale.toUpperCase()}] ${item.h1} — ${base}/${item.locale}/${item.slug}`,
      `- Country & Currency: ${item.countryName} (${item.nativeCountryName}, ${item.currency})`,
      `- Banks: ${item.banksHighlight}`,
      `- Accounting Formats: ${item.formatsHighlight}`,
      `- Compliance: ${item.compliance.statuteBadge}`,
      "",
    ]),
    "## Supported Bank & Accounting Format Converters (28)",
    ...CONVERTER_PRESETS.flatMap((p) => [
      `### ${p.bankName} — ${base}/converters/${p.slug}`,
      `- Region: ${p.country} (${p.currency}, ${p.region.toUpperCase()} number/date rules)`,
      `- Default Export: ${p.defaultFormat}`,
      `- Summary: ${p.lead}`,
      `- Reconciliation Note: ${p.reconciliationNote}`,
      "",
    ]),
  ];

  return new Response(sections.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
