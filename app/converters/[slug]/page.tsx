import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { BankConverterStudio } from "@/components/BankConverterStudio";
import { CONVERTER_PRESETS, getPresetBySlug } from "@/lib/converter-presets";
import { SITE_CONFIG } from "@/lib/site-config";

export function generateStaticParams() {
  return CONVERTER_PRESETS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const preset = getPresetBySlug(slug);
  if (!preset) return {};

  return {
    title: preset.title,
    description: preset.metaDescription,
    alternates: {
      canonical: `/converters/${preset.slug}`,
    },
    openGraph: {
      title: preset.title,
      description: preset.metaDescription,
      url: `/converters/${preset.slug}`,
      images: [
        {
          url: preset.ogImage,
          width: 1200,
          height: 630,
          alt: preset.h1,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: preset.title,
      description: preset.metaDescription,
      images: [preset.ogImage],
    },
  };
}

export default async function ConverterPresetPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const preset = getPresetBySlug(slug);
  if (!preset) notFound();

  const related = CONVERTER_PRESETS.filter(
    (p) => p.slug !== preset.slug && (p.category === preset.category || p.region === preset.region)
  ).slice(0, 6);

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${preset.bankName} Converter — ${SITE_CONFIG.brandName}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web Browser (Local Client-Side)",
    url: `${SITE_CONFIG.baseUrl}/converters/${preset.slug}`,
    description: preset.metaDescription,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preset.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.baseUrl },
      { "@type": "ListItem", position: 2, name: "Converters", item: `${SITE_CONFIG.baseUrl}/#converters` },
      {
        "@type": "ListItem",
        position: 3,
        name: preset.bankName,
        item: `${SITE_CONFIG.baseUrl}/converters/${preset.slug}`,
      },
    ],
  };

  return (
    <div className="lb-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="lb-hero">
        <nav className="lb-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/#converters">Converters</Link>
          <span>/</span>
          <span>{preset.bankName}</span>
        </nav>

        <div className="lb-eyebrow">
          <ShieldCheck size={15} />
          <span>
            {preset.country} · {preset.currency} · 0 Bytes Uploaded · DSGVO / GDPR Local Engine
          </span>
        </div>

        <h1 className="lb-h1">{preset.h1}</h1>
        <p className="lb-lead">{preset.lead}</p>

        <BankConverterStudio
          presetSlug={preset.slug}
          initialRegion={preset.region}
          initialFormat={preset.defaultFormat}
          initialSampleText={preset.sampleText}
          initialSampleLabel={`${preset.bankName} (${preset.currency})`}
        />
      </section>

      <figure className="lb-visual-frame">
        <img
          src={preset.ogImage}
          alt={`${preset.h1} visual ledger verification blueprint`}
          width={1200}
          height={630}
        />
        <figcaption className="lb-visual-caption">
          {preset.bankName} ({preset.country} · {preset.currency}) — {preset.reconciliationNote}
        </figcaption>
      </figure>

      <section className="lb-section">
        <div className="lb-grid-2">
          {preset.sections.map((sec) => (
            <article key={sec.h2} className="lb-card">
              <h2>{sec.h2}</h2>
              <p>{sec.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lb-section">
        <h2 className="lb-section-title">Frequently Asked Questions</h2>
        <div className="lb-faq-list">
          {preset.faqs.map((faq) => (
            <div key={faq.q} className="lb-faq-item">
              <h3 className="lb-faq-q">{faq.q}</h3>
              <p className="lb-faq-a">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lb-section">
        <h2 className="lb-section-title">Related Bank &amp; Accounting Converters</h2>
        <div className="lb-preset-grid">
          {related.map((item) => (
            <Link key={item.slug} href={`/converters/${item.slug}`} className="lb-preset-link">
              <strong>{item.bankName}</strong>
              <span className="lb-preset-meta">
                {item.country} · {item.currency} · {item.defaultFormat.replace("_", " ").toUpperCase()}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
