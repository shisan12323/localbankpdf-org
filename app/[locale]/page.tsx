import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { BankConverterStudio } from "@/components/BankConverterStudio";
import { CONVERTER_PRESETS } from "@/lib/converter-presets";
import { getLocaleCopy, NON_DEFAULT_LOCALES, type SupportedLocale } from "@/lib/i18n";
import type { ExportFormatId, RegionFormat } from "@/lib/statement-parser";

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

const LOCALE_DEFAULTS: Record<Exclude<SupportedLocale, "en">, { region: RegionFormat; format: ExportFormatId }> = {
  de: { region: "eu", format: "datev_extf" },
  fr: { region: "eu", format: "french_fec" },
  ja: { region: "jp", format: "freee_csv" },
  es: { region: "eu", format: "xlsx" },
  pt: { region: "br", format: "ofx_22" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!NON_DEFAULT_LOCALES.includes(locale as Exclude<SupportedLocale, "en">)) {
    return {};
  }
  const copy = getLocaleCopy(locale);
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/",
        de: "/de",
        fr: "/fr",
        ja: "/ja",
        es: "/es",
        pt: "/pt",
      },
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: `/${locale}`,
      images: [{ url: copy.ogImage, width: 1200, height: 630, alt: copy.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [copy.ogImage],
    },
  };
}

export default async function LocalizedLandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!NON_DEFAULT_LOCALES.includes(locale as Exclude<SupportedLocale, "en">)) {
    notFound();
  }

  const typedLocale = locale as Exclude<SupportedLocale, "en">;
  const copy = getLocaleCopy(typedLocale);
  const defaults = LOCALE_DEFAULTS[typedLocale];

  return (
    <div className="lb-container">
      <section className="lb-hero">
        <div className="lb-eyebrow">
          <ShieldCheck size={15} />
          <span>{copy.eyebrow}</span>
        </div>
        <h1 className="lb-h1">{copy.h1}</h1>
        <p className="lb-lead">{copy.subtitle}</p>
        <BankConverterStudio
          presetSlug={`locale-${typedLocale}`}
          initialRegion={defaults.region}
          initialFormat={defaults.format}
          labels={{
            zeroUploadBadge: copy.zeroUploadBadge,
            dropzoneTitle: copy.dropzoneTitle,
            dropzoneHint: copy.dropzoneHint,
            uploadTabLabel: copy.uploadTabLabel,
            pasteTabLabel: copy.pasteTabLabel,
            sampleHeading: copy.sampleHeading,
            reconciledLabel: copy.reconciledLabel,
            discrepancyLabel: copy.discrepancyLabel,
            exportButton: copy.exportButton,
            freeTierNote: copy.freeTierNote,
          }}
        />
      </section>

      <figure className="lb-visual-frame">
        <img src={copy.ogImage} alt={copy.h1} width={1200} height={630} />
        <figcaption className="lb-visual-caption">{copy.eyebrow}</figcaption>
      </figure>

      <section className="lb-section">
        <div className="lb-grid-2">
          {copy.sections.map((sec) => (
            <article key={sec.heading} className="lb-card">
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lb-section">
        <h2 className="lb-section-title">{copy.nav.converters}</h2>
        <div className="lb-preset-grid">
          {CONVERTER_PRESETS.slice(0, 12).map((p) => (
            <Link key={p.slug} href={`/converters/${p.slug}`} className="lb-preset-link">
              <strong>{p.bankName}</strong>
              <span className="lb-preset-meta">
                {p.country} · {p.currency}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
