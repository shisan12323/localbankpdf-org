import type { MetadataRoute } from "next";
import { CONVERTER_PRESETS } from "@/lib/converter-presets";
import { EU_LOCALIZED_CONVERTERS } from "@/lib/eu-localized-converters";
import { NON_DEFAULT_LOCALES } from "@/lib/i18n";
import { SITE_CONFIG } from "@/lib/site-config";

const LAST_MOD = new Date("2026-12-10T12:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.baseUrl;

  const corePages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: LAST_MOD, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/converters`, lastModified: LAST_MOD, changeFrequency: "weekly", priority: 0.95 },
    ...NON_DEFAULT_LOCALES.map((loc) => ({
      url: `${base}/${loc}`,
      lastModified: LAST_MOD,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { url: `${base}/pricing`, lastModified: LAST_MOD, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/about`, lastModified: LAST_MOD, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: LAST_MOD, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/privacy`, lastModified: LAST_MOD, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/terms`, lastModified: LAST_MOD, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/refund-policy`, lastModified: LAST_MOD, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/cookie-policy`, lastModified: LAST_MOD, changeFrequency: "yearly", priority: 0.4 },
  ];

  const euLocalizedPages: MetadataRoute.Sitemap = EU_LOCALIZED_CONVERTERS.map((item) => ({
    url: `${base}/${item.locale}/${item.slug}`,
    lastModified: LAST_MOD,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const converterPages: MetadataRoute.Sitemap = CONVERTER_PRESETS.map((preset) => ({
    url: `${base}/converters/${preset.slug}`,
    lastModified: LAST_MOD,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...corePages, ...euLocalizedPages, ...converterPages];
}
