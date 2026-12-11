import type { SupportedLocale } from "@/lib/i18n";
import type { ExportFormatId, RegionFormat } from "@/lib/statement-parser";

export type EuLocalizedLocale = "de" | "fr" | "es" | "pl" | "nl" | "it" | "sv" | "nb" | "da" | "fi";

export interface EuLocalizedConverter {
  locale: EuLocalizedLocale;
  htmlLang: string;
  slug: string;
  countryName: string;
  nativeCountryName: string;
  currency: string;
  region: RegionFormat;
  defaultFormat: ExportFormatId;
  layoutVariant: 0 | 1 | 2 | 3 | 4;
  shortFooterLabel: string;
  banksHighlight: string;
  formatsHighlight: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  breadcrumbs: { home: string; localeLabel: string; current: string };
  trustBadges: [string, string, string, string];
  sampleLabel: string;
  sampleText: string;
  reconciliationNote: string;
  reconciliationNoteLabel: string;
  ogImage: string;
  visuals: [
    { src: string; title: string; caption: string; alt: string },
    { src: string; title: string; caption: string; alt: string },
    { src: string; title: string; caption: string; alt: string },
  ];
  whyHeading: string;
  whyLead: string;
  whyParagraphs: [string, string];
  specTitle: string;
  specMetrics: [
    { label: string; value: string },
    { label: string; value: string },
    { label: string; value: string },
    { label: string; value: string },
  ];
  visualsHeading: string;
  visualsIntro: string;
  stepsHeading: string;
  steps: [
    { num: "01"; title: string; detail: string },
    { num: "02"; title: string; detail: string },
    { num: "03"; title: string; detail: string },
  ];
  compliance: {
    jurisdiction: string;
    statuteBadge: string;
    heading: string;
    summary: string;
    rules: [
      { code: string; title: string; detail: string },
      { code: string; title: string; detail: string },
      { code: string; title: string; detail: string },
      { code: string; title: string; detail: string },
    ];
    retentionLabel: string;
    retentionLaw: string;
    schemaLabel: string;
    importSchema: string;
    privacyLabel: string;
    privacyPosture: string;
  };
  capabilitiesHeading: string;
  capabilities: [string, string, string, string, string, string];
  scopeHeading: string;
  inScopeTitle: string;
  inScope: [string, string, string, string];
  outScopeTitle: string;
  outScope: [string, string, string, string];
  personasHeading: string;
  scenarioLabel: string;
  outcomeLabel: string;
  takeawayLabel: string;
  personas: [
    { role: string; badge: string; scenario: string; outcome: string; takeaway: string },
    { role: string; badge: string; scenario: string; outcome: string; takeaway: string },
    { role: string; badge: string; scenario: string; outcome: string; takeaway: string },
  ];
  pricingHeading: string;
  pricingSub: string;
  pricingCtaPrefix: string;
  pricingUnitLabel: string;
  faqHeading: string;
  faqs: Array<{ q: string; a: string }>;
  noticeHeading: string;
  noticeBody: string;
  privacyLinkLabel: string;
  termsLinkLabel: string;
  relatedHeading: string;
  relatedGlobalHeading: string;
}

export const EU_LOCALIZED_CONVERTERS: EuLocalizedConverter[] = [
  // 0: DE — Archetype 0
  {
    locale: "de",
    htmlLang: "de",
    slug: "kontoauszug-pdf-in-datev-excel",
    countryName: "Germany",
    nativeCountryName: "Deutschland",
    currency: "EUR",
    region: "eu",
    defaultFormat: "datev_extf",
    layoutVariant: 0,
    shortFooterLabel: "DE · Kontoauszug → DATEV/Excel",
    banksHighlight: "Sparkasse, Deutsche Bank, Commerzbank, ING, N26",
    formatsHighlight: "DATEV EXTF v700 · SWIFT MT940 · Excel (.xlsx)",
    title: "Kontoauszug PDF in DATEV EXTF, MT940 & Excel umwandeln — 100 % lokal | LocalBankPDF",
    metaDescription:
      "Sparkasse-, Deutsche-Bank- und Commerzbank-Kontoauszug-PDFs 100 % lokal im Browser in DATEV EXTF v700, SWIFT MT940 (.sta) und Excel (.xlsx) umwandeln. DSGVO & GoBD-orientiert mit 0 Bytes Upload.",
    eyebrow: "Deutschland · EUR · 0 Bytes hochgeladen · DSGVO / GoBD Lokal-Engine",
    h1: "Kontoauszug PDF in DATEV EXTF, MT940 & Excel lokal umwandeln",
    lead:
      "Extrahieren Sie Buchungszeilen aus Sparkasse, Deutsche Bank, Commerzbank, ING-DiBa und N26 direkt im Browser-RAM. Anfangssaldo, Soll/Haben und Endsaldo werden automatisch auf 0,00 EUR Differenz geprüft.",
    breadcrumbs: {
      home: "Startseite",
      localeLabel: "Deutsch",
      current: "Kontoauszug PDF → DATEV & Excel",
    },
    trustBadges: [
      "0 Bytes Server-Upload (DSGVO Art. 32)",
      "DATEV EXTF v700 & SWIFT MT940 (.sta)",
      "Automatische Saldenprüfung (Δ 0,00 EUR)",
      "SKR03 / SKR04 KI-Vorkontierung (geschwärzt)",
    ],
    sampleLabel: "Sparkasse KölnBonn (DE · EUR)",
    sampleText: `Sparkasse KoelnBonn Kontoauszug Nr. 2026/11
IBAN: DE89 3704 0044 0532 0130 00   Waehrung: EUR
Alter Kontostand vom 31.10.2026: 12.450,80 EUR
02.11.2026  SEPA-Gutschrift MUELLER GMBH RE-2026-881       +4.820,00   17.270,80
04.11.2026  SEPA-Lastschrift AWS EMEA SARL Cloud Hosting     -642,35   16.628,45
07.11.2026  SEPA-Ueberweisung BUERO MIETE NOVEMBER         -1.850,00   14.778,45
11.11.2026  Kartenzahlung DEUTSCHE BAHN FERNVERKEHR          -148,90   14.629,55
15.11.2026  SEPA-Gutschrift NORDLICHT DESIGN AG            +2.950,00   17.579,55
24.11.2026  SEPA-Ueberweisung FINANZAMT UMSATZSTEUER       -1.120,40   16.459,15
28.11.2026  Kontofuehrungsgebuehr Abrechnung 11/2026          -14,50   16.444,65
Neuer Kontostand vom 30.11.2026: 16.444,65 EUR`,
    reconciliationNoteLabel: "Saldenprüfungs-Hinweis:",
    reconciliationNote:
      "Prüft Alter Kontostand + Haben − Soll = Neuer Kontostand zeilenweise für Sparkasse, Deutsche Bank und Commerzbank vor dem DATEV-EXTF-Import.",
    ogImage: "/og/eu/de-kontoauszug-pdf-in-datev-excel.png",
    visuals: [
      {
        src: "/img-eu/de-kontoauszug-pdf-in-datev-excel/ledger.webp",
        title: "Strukturierte Buchungszeilen aus Sparkasse & Deutsche Bank",
        caption: "Buchungstag, mehrzeiliger Verwendungszweck, Soll/Haben-Betrag in EUR und geprüfter Fortschreibungssaldo (Δ 0,00).",
        alt: "Kontoauszug PDF lokal in strukturierte DATEV- und Excel-Buchungstabelle extrahiert",
      },
      {
        src: "/img-eu/de-kontoauszug-pdf-in-datev-excel/reconcile.webp",
        title: "DSGVO Zero-Upload-Tresor & IBAN-Schwärzung",
        caption: "Verarbeitung ausschließlich im Browser-RAM ohne Cloud-AVV; im KI-Modus werden IBANs vorab lokal maskiert.",
        alt: "DSGVO Zero-Upload Browser-Architektur mit automatischer Saldenprüfung für deutsche Banken",
      },
      {
        src: "/img-eu/de-kontoauszug-pdf-in-datev-excel/export.webp",
        title: "DATEV EXTF v700, SWIFT MT940 (.sta) & Excel (.xlsx)",
        caption: "Semikolon-getrennter DATEV-Buchungsstapel mit S/H-Kennzeichen, deutschem Kommaformat und MT940-Tags.",
        alt: "Export-Vorschau für DATEV EXTF v700, SWIFT MT940 und natives Excel xlsx",
      },
    ],
    whyHeading: "Warum Steuerkanzleien und GmbHs Kontoauszüge lokal statt in der Cloud konvertieren",
    whyLead:
      "Das Hochladen roher Kontoauszug-PDFs auf unbekannte Webserver birgt sofortige DSGVO-Haftungsrisiken durch offengelegte Mandanten-IBANs, Gehaltszahlungen und Finanzamt-Referenzen.",
    whyParagraphs: [
      "Bei der monatlichen Finanzbuchhaltung mit Sparkasse-, Deutsche-Bank- oder Commerzbank-PDFs zerstört einfaches Kopieren regelmäßig deutsche Komma-Dezimalzahlen (1.234,56 EUR), verschiebt Soll/Haben-Vorzeichen und verliert mehrzeilige Verwendungszwecke. LocalBankPDF liest die exakten PDF-Koordinaten per pdfjs-dist direkt in Ihrem Browser aus.",
      "Für maximalen Datenschutz bleibt der Klassik-Offline-Modus bei exakt 0 ausgehenden Bytes. Wer schneller vorkontieren möchte, aktiviert den geschwärzten KI-Modus für SKR03/SKR04-Vorschläge, nachdem alle IBANs und Kontonummern lokal maskiert wurden.",
    ],
    specTitle: "Deutschland-Parser & DATEV-Spezifikation",
    specMetrics: [
      { label: "Unterstützte Banken", value: "Sparkasse, Deutsche Bank, Commerzbank, ING" },
      { label: "Zahlen & Währung", value: "1.234,56 EUR · TT.MM.JJJJ" },
      { label: "Standard-Export", value: "DATEV EXTF v700 · MT940 · XLSX" },
      { label: "Datenschutz", value: "0 Bytes Upload · DSGVO Art. 32" },
    ],
    visualsHeading: "Visueller Durchlauf: Vom PDF-Kontoauszug zum geprüften DATEV-Stapel",
    visualsIntro:
      "So prüft LocalBankPDF deutsche Kontoauszüge lokal auf Rechenfehler und bereitet importfertige DATEV-EXTF-, MT940- und Excel-Dateien auf.",
    stepsHeading: "Kontoauszug PDF in 3 Schritten lokal in DATEV & Excel umwandeln",
    steps: [
      {
        num: "01",
        title: "Kontoauszug-PDF lokal ablegen oder Muster testen",
        detail: "Ziehen Sie einen oder mehrere PDF-Kontoauszüge von Sparkasse, Deutsche Bank oder Commerzbank in das Feld. Die PDF-Analyse startet sofort im Browser-RAM mit 0 Bytes Upload.",
      },
      {
        num: "02",
        title: "Saldenprüfung (Δ 0,00) & optionale SKR03/SKR04-Kodierung",
        detail: "Kontrollieren Sie das grüne Abgleich-Siegel (Alter Kontostand + Haben − Soll = Neuer Kontostand) und prüfen Sie bei Bedarf automatisch vorgeschlagene SKR03/SKR04-Konten.",
      },
      {
        num: "03",
        title: "DATEV EXTF v700, MT940 (.sta) oder Excel (.xlsx) exportieren",
        detail: "Exportieren Sie die ersten 15 Buchungszeilen sofort kostenlos zum Test-Import in DATEV Kanzlei-Rechnungswesen, Lexoffice oder sevDesk — oder nutzen Sie einmalige Credit-Packs.",
      },
    ],
    compliance: {
      jurisdiction: "Deutschland (DE) & DACH",
      statuteBadge: "DSGVO Art. 5/32 · GoBD · § 147 AO · DATEV v700",
      heading: "DSGVO-Datenschutz, GoBD-Aufbewahrung & DATEV-EXTF-Konformität",
      summary:
        "Deutsche Unternehmen und Steuerberater müssen sowohl die DSGVO bei der Verarbeitung personenbezogener Bankdaten als auch die GoBD-Grundsätze zur Unveränderbarkeit digitaler Belege einhalten. LocalBankPDF trennt lokale Konvertierung sauber von der Original-Belegarchivierung.",
      rules: [
        {
          code: "DSGVO Art. 32",
          title: "Kein Auftragsverarbeiter-Risiko im Offline-Modus",
          detail: "Im lokalen Klassik-Modus verlassen 0 Bytes Ihr Endgerät — kein Cloud-Speicher für Mandanten-IBANs oder Lohnüberweisungen.",
        },
        {
          code: "DATEV v700",
          title: "EXTF-Buchungsstapel mit Semikolon & S/H",
          detail: "UTF-8 BOM, Semikolon-Trennzeichen (;), deutsches Komma-Dezimalformat, TTMM-Belegdatum und eindeutiges Soll-/Haben-Kennzeichen.",
        },
        {
          code: "GoBD / § 147 AO",
          title: "Original-Kontoauszug unverändert archivieren",
          detail: "Die exportierte DATEV/Excel-Datei dient als Buchungsimport-Hilfe; bewahren Sie das originale Bank-PDF 8 Jahre (Buchungsbelege nach BEG IV) bzw. 10 Jahre (Bücher) revisionssicher auf.",
        },
        {
          code: "MT940 .STA",
          title: "SWIFT-Tags :20:, :60F:, :61:, :86: & :62F:",
          detail: "Direkt einlesbar in DATEV Unternehmen online, Lexware, Sage 50, Diamant und SAP.",
        },
      ],
      retentionLabel: "Gesetzliche Aufbewahrungsfrist",
      retentionLaw: "8 Jahre für Buchungsbelege / Kontoauszüge (§ 147 Abs. 1 Nr. 4 AO seit BEG IV), 10 Jahre für Bücher und Jahresabschlüsse im GoBD-Originalformat.",
      schemaLabel: "Unterstützte Buchhaltungsformate",
      importSchema: "DATEV EXTF v700 CSV (SKR03/SKR04), SWIFT MT940 (.sta), Excel (.xlsx), UTF-8 BOM CSV.",
      privacyLabel: "Datenschutz-Architektur",
      privacyPosture: "100 % lokale Browser-Verarbeitung (0 Bytes Upload); im KI-Modus lokale Schwärzung aller IBANs und Kontonummern vor Versand.",
    },
    capabilitiesHeading: "Was der deutsche Kontoauszug-Konverter automatisch erkennt und prüft",
    capabilities: [
      "Liest native Text-PDFs von Sparkasse, Deutsche Bank, Commerzbank, Volksbank, ING-DiBa, Postbank und N26 lokal im Browser.",
      "Erkennt automatisch deutsche Tausenderpunkte und Dezimalkommas (12.450,80 EUR) sowie TT.MM.JJJJ-Daten.",
      "Prüft Alter Kontostand + Haben − Soll = Neuer Kontostand sowie jede Zwischenzeile auf Rechendifferenzen.",
      "Erzeugt echte OOXML-Excel-Dateien (.xlsx) ohne kaputte Zahlenformate in Microsoft Excel DE.",
      "Exportiert DATEV EXTF Buchungsstapel und SWIFT MT940 (.sta) für Steuerberater, Lexoffice, sevDesk und DATEV.",
      "Schlägt im geschwärzten KI-Modus SKR03- und SKR04-Sachkonten sowie USt-Hinweise vor.",
    ],
    scopeHeading: "Leistungsumfang & ehrliche Grenzen für deutsche Kontoauszüge",
    inScopeTitle: "Im lokalen Konverter enthalten",
    inScope: [
      "100 % browserlokale PDF-Extraktion per pdfjs-dist mit 0-Bytes-Upload-Garantie.",
      "Vollständige Saldenprüfung und Normalisierung von SEPA-Gutschriften, Lastschriften und Gebühren.",
      "Dual-Workbench: Geschwärzter KI-Modus (SKR03/SKR04) + 100 % Offline-Klassik-Modus.",
      "Erste 15 Buchungszeilen gratis; dauerhafte Einmal-Credit-Packs ohne monatliches Abo.",
    ],
    outScopeTitle: "Wann ein anderer Schritt nötig ist",
    outScope: [
      "Reine Bild-Scans oder abfotografierte Papierauszüge ohne Textschicht benötigen vorab eine OCR-Erkennung.",
      "Passwortgeschützte PDF-Kontoauszüge müssen vor dem Import lokal entsperrt werden.",
      "SKR03/SKR04- und USt-Vorschläge ersetzen keine verbindliche steuerliche Prüfung durch Steuerberater.",
      "Kein direkter FinTS/HBCI- oder PSD2-Live-Bankabruf — spezialisiert auf historische PDF-Archive und geschlossene Konten.",
    ],
    personasHeading: "Typische Einsatzszenarien in deutschen Kanzleien & Unternehmen",
    scenarioLabel: "Ausgangslage:",
    outcomeLabel: "Ergebnis:",
    takeawayLabel: "Nutzen:",
    personas: [
      {
        role: "Steuerfachangestellte in einer DATEV-Kanzlei",
        badge: "DATEV EXTF Monatsabschluss",
        scenario: "Ein Neumandant liefert 12 Monate Sparkasse-Kontoauszüge ausschließlich als PDF statt über RZ-Bankinfo.",
        outcome: "Wandelt das gesamte Geschäftsjahr in wenigen Minuten lokal in DATEV EXTF um — mit bestätigter Saldendifferenz 0,00 EUR.",
        takeaway: "Spart stundenlanges Abtippen und schließt Cloud-DSGVO-Risiken aus.",
      },
      {
        role: "Kaufmännische Leitung (GmbH / UG)",
        badge: "DSGVO & GoBD Audit",
        scenario: "Die interne IT-Richtlinie untersagt das Hochladen von Bankauszügen mit Gehaltsdaten in externe Online-Konverter.",
        outcome: "Nutzt den 100 % Offline-Modus im Browser und liefert geprüfte Excel- und MT940-Dateien an das Controlling.",
        takeaway: "Besteht interne Datenschutzprüfungen ohne zusätzlichen AV-Vertrag.",
      },
      {
        role: "E-Commerce-Gründer & Freelancer",
        badge: "Lexoffice / sevDesk Vorbereitung",
        scenario: "Mehrere Geschäftskonten (N26, ING, Commerzbank) müssen vor der USt-Voranmeldung sauber abgestimmt werden.",
        outcome: "Exportiert bereinigte CSV/Excel-Tabellen inklusive lokaler IBAN-Schwärzung bei der KI-Kategorisierung.",
        takeaway: "Weniger Rückfragen und geringere Nachbearbeitungskosten beim Steuerberater.",
      },
    ],
    pricingHeading: "Einmalige Seiten-Credit-Packs ohne Abo-Bindung",
    pricingSub:
      "Testen Sie die ersten 15 Buchungszeilen jedes deutschen Kontoauszugs sofort kostenlos. Für komplette Jahresstapel gelten dauerhaft gültige Einmal-Packs.",
    pricingCtaPrefix: "Auswählen:",
    pricingUnitLabel: "einmalig · Seiten",
    faqHeading: "Häufige Fragen zum Kontoauszug PDF → DATEV & Excel Konverter",
    faqs: [
      {
        q: "Werden meine Sparkasse- oder Deutsche-Bank-PDFs auf einen Server hochgeladen?",
        a: "Nein. Im Klassik-Offline-Modus werden exakt 0 Bytes an externe Server übertragen. Die gesamte PDF-Extraktion und DATEV/Excel-Generierung läuft lokal in Ihrem Browser.",
      },
      {
        q: "Entspricht der DATEV-Export dem EXTF-Format v700 für Kanzlei-Rechnungswesen?",
        a: "Ja. LocalBankPDF erzeugt eine UTF-8-BOM-Datei mit Semikolon-Trennung, EXTF-Kopfzeile, deutschem Komma-Dezimalformat, Soll-/Haben-Kennzeichen (S/H) und TTMM-Belegdatum.",
      },
      {
        q: "Ersetzt der CSV/DATEV-Export die GoBD-Aufbewahrung des Original-PDFs?",
        a: "Nein. Nach GoBD und § 147 AO müssen die ursprünglichen elektronischen Bank-PDFs unverändert archiviert werden. Die exportierten Dateien dienen dem strukturierten Buchhaltungsimport.",
      },
      {
        q: "Wie erkennt das Tool Fehler bei mehrzeiligen Verwendungszwecken?",
        a: "Die integrierte Saldenprüfung vergleicht jede Zeile gegen den laufenden Kontostand sowie Alter Kontostand + Haben − Soll gegen den Neuen Kontostand und hebt jede Abweichung farblich hervor.",
      },
      {
        q: "Kann ich auch SWIFT MT940 (.sta) für Lexware oder SAP erzeugen?",
        a: "Ja. Wählen Sie im Studio einfach SWIFT MT940 (.sta) aus — das Tool generiert strukturierte :20:, :25:, :60F:, :61:, :86: und :62F: Blöcke lokal im Browser.",
      },
      {
        q: "Wie viele Buchungszeilen kann ich kostenlos prüfen?",
        a: "Sie können unbegrenzt viele PDFs lokal prüfen und die ersten 15 Zeilen pro Export sofort kostenlos herunterladen, bevor Sie ein einmaliges Credit-Pack wählen.",
      },
    ],
    noticeHeading: "Hinweis zu DSGVO & steuerlicher Prüfung",
    noticeBody:
      "LocalBankPDF verarbeitet PDF-Kontoauszüge im Offline-Modus ausschließlich lokal im Browser-RAM. Vergleichen Sie Summen und Endsalden vor der endgültigen Buchung stets mit dem Original-Kontoauszug Ihrer Bank.",
    privacyLinkLabel: "Datenschutzerklärung",
    termsLinkLabel: "Nutzungsbedingungen",
    relatedHeading: "Weitere europäische & nordische Kontoauszug-Konverter",
    relatedGlobalHeading: "Spezialisierte Bank- & Format-Konverter",
  },

  // 1: FR — Archetype 1
  {
    locale: "fr",
    htmlLang: "fr",
    slug: "releve-bancaire-pdf-en-fec-excel",
    countryName: "France",
    nativeCountryName: "France",
    currency: "EUR",
    region: "eu",
    defaultFormat: "french_fec",
    layoutVariant: 1,
    shortFooterLabel: "FR · Relevé PDF → FEC/Excel",
    banksHighlight: "BNP Paribas, Société Générale, Crédit Agricole, Qonto",
    formatsHighlight: "FEC DGFiP 18 colonnes · Excel (.xlsx) · CSV",
    title: "Convertir un Relevé Bancaire PDF en FEC DGFiP & Excel localement | LocalBankPDF",
    metaDescription:
      "Transformez vos relevés bancaires PDF BNP Paribas, Société Générale et Crédit Agricole en FEC 18 colonnes (Art. A47 A-1 du LPF) et Excel (.xlsx) 100 % localement dans le navigateur, conforme RGPD.",
    eyebrow: "France · EUR · 0 octet transmis · RGPD / CNIL & FEC DGFiP",
    h1: "Convertir un relevé bancaire PDF en FEC DGFiP (18 colonnes) et Excel — localement",
    lead:
      "Extrayez vos opérations BNP Paribas, Société Générale, Crédit Agricole ou Banque Populaire dans la mémoire de votre navigateur avec contrôle automatique de l'ancien et du nouveau solde.",
    breadcrumbs: {
      home: "Accueil",
      localeLabel: "Français",
      current: "Relevé PDF → FEC & Excel",
    },
    trustBadges: [
      "0 octet envoyé (RGPD / CNIL local)",
      "FEC 18 colonnes (Art. A47 A-1 LPF)",
      "Contrôle mathématique du solde (Δ 0,00)",
      "Compatible Pennylane, Sage, Cegid & Excel",
    ],
    sampleLabel: "BNP Paribas Pro (FR · EUR)",
    sampleText: `BNP PARIBAS Releve de Compte Professionnel
IBAN: FR76 3000 4028 3700 0100 4567 891   Devise: EUR
Ancien Solde au 31/10/2026: 19.320,00 EUR
03/11/2026  VIR SEPA RECU ATELIER LUMIERE FACT-219         +6.400,00   25.720,00
06/11/2026  PRLV SEPA URSSAF ILE DE FRANCE                 -2.185,50   23.534,50
10/11/2026  CB SNCF VOYAGEURS PARIS LYON                     -134,00   23.400,50
14/11/2026  PRLV SEPA ORANGE BUSINESS SERVICES                -78,40   23.322,10
18/11/2026  VIR SEPA RECU MAISON VERNE SAS                 +3.750,00   27.072,10
22/11/2026  PRLV SEPA OVHCLOUD ROUBAIX                       -215,80   26.856,30
27/11/2026  FRAIS TENUE DE COMPTE PRO                         -29,00   26.827,30
Nouveau Solde au 30/11/2026: 26.827,30 EUR`,
    reconciliationNoteLabel: "Contrôle de rapprochement :",
    reconciliationNote:
      "Vérifie Ancien Solde + Crédits − Débits = Nouveau Solde ligne par ligne avant la génération du journal de banque 512000 au format FEC ou Excel.",
    ogImage: "/og/eu/fr-releve-bancaire-pdf-en-fec-excel.png",
    visuals: [
      {
        src: "/img-eu/fr-releve-bancaire-pdf-en-fec-excel/ledger.webp",
        title: "Extraction structurée BNP Paribas & Société Générale",
        caption: "Dates JJ/MM/AAAA, libellés SEPA/URSSAF multi-lignes, montants signés en EUR et solde progressif vérifié.",
        alt: "Tableau de transactions extrait localement d'un relevé bancaire PDF français",
      },
      {
        src: "/img-eu/fr-releve-bancaire-pdf-en-fec-excel/reconcile.webp",
        title: "Coffre local RGPD & masquage IBAN côté navigateur",
        caption: "Vos PDF bancaires ne transitent par aucun serveur tiers ; la vérification mathématique s'exécute en local.",
        alt: "Architecture locale RGPD zéro upload avec vérification mathématique du solde",
      },
      {
        src: "/img-eu/fr-releve-bancaire-pdf-en-fec-excel/export.webp",
        title: "Export FEC 18 colonnes (|) & classeur Excel (.xlsx)",
        caption: "En-têtes DGFiP exacts (JournalCode à Idevise), compte 512000 et formatage décimal français à la virgule.",
        alt: "Export FEC DGFiP 18 colonnes et Excel xlsx prêt pour Pennylane Sage Cegid",
      },
    ],
    whyHeading: "Pourquoi les cabinets comptables et PME convertissent leurs relevés PDF en local",
    whyLead:
      "Envoyer des relevés bancaires contenant des IBAN, virements de paie et prélèvements URSSAF vers un service cloud crée une exposition RGPD évitable. LocalBankPDF exécute toute l'analyse dans votre navigateur.",
    whyParagraphs: [
      "Lors d'une reprise de dossier ou d'un contrôle fiscal, copier-coller des pages PDF de BNP Paribas, Société Générale ou Crédit Agricole casse les colonnes Débit/Crédit et les libellés sur plusieurs lignes. Notre moteur pdfjs-dist reconstruit les coordonnées exactes et contrôle chaque solde intermédiaire.",
      "En mode Classique 100 % hors ligne, aucun octet bancaire ne quitte votre poste. Vous pouvez également activer l'aide à la catégorisation avec masquage local préalable des IBAN et références sensibles.",
    ],
    specTitle: "Spécification France & Export FEC",
    specMetrics: [
      { label: "Banques ciblées", value: "BNP Paribas, SG, Crédit Agricole, LCL" },
      { label: "Format & Devise", value: "1.234,56 EUR · JJ/MM/AAAA" },
      { label: "Export principal", value: "FEC 18 col. (|) · Excel · CSV" },
      { label: "Confidentialité", value: "0 octet envoyé · RGPD / CNIL" },
    ],
    visualsHeading: "Aperçu visuel : du relevé bancaire PDF au FEC et au classeur Excel vérifié",
    visualsIntro:
      "Découvrez comment LocalBankPDF contrôle la continuité des soldes français et prépare vos écritures de banque PCG 512000.",
    stepsHeading: "Convertir un relevé bancaire PDF en FEC ou Excel en 3 étapes",
    steps: [
      {
        num: "01",
        title: "Déposez votre relevé bancaire PDF en local",
        detail: "Importez un ou plusieurs PDF BNP Paribas, Société Générale ou Crédit Agricole dans votre navigateur. Zéro transfert réseau vers un serveur externe.",
      },
      {
        num: "02",
        title: "Validez la cohérence mathématique du solde (Δ 0,00)",
        detail: "Le moteur vérifie Ancien Solde + Crédits − Débits = Nouveau Solde et signale toute ligne atypique avant export.",
      },
      {
        num: "03",
        title: "Téléchargez le fichier FEC 18 colonnes, Excel (.xlsx) ou CSV",
        detail: "Testez immédiatement le mapping sur les 15 premières lignes gratuitement, puis débloquez vos lots complets via un pack de crédits unique.",
      },
    ],
    compliance: {
      jurisdiction: "France (FR)",
      statuteBadge: "RGPD / CNIL · Art. A47 A-1 du LPF · Code de commerce",
      heading: "Conformité RGPD, format FEC DGFiP et délais légaux de conservation",
      summary:
        "Les entreprises soumises au contrôle de la DGFiP doivent produire des écritures compatibles avec l'article A47 A-1 du Livre des Procédures Fiscales (LPF) tout en garantissant la confidentialité RGPD des données bancaires.",
      rules: [
        {
          code: "Art. A47 A-1",
          title: "Structure FEC 18 colonnes séparées par pipe (|)",
          detail: "Génère les 18 champs normalisés (JournalCode|JournalLib|...|Montantdevise|Idevise) avec dates AAAAMMJJ et virgule décimale.",
        },
        {
          code: "PCG 512000",
          title: "Journal de banque BQ prêt pour reprise",
          detail: "Pré-structure le code journal BQ et le compte 512000 pour accélérer l'import dans Pennylane, Sage, Cegid, ACD ou Quadratus.",
        },
        {
          code: "RGPD / CNIL",
          title: "Zéro sous-traitant cloud sur vos PDF bancaires",
          detail: "Traitement exclusivement en RAM locale : aucune copie de relevé n'est stockée sur un serveur tiers.",
        },
        {
          code: "L123-22 C.com",
          title: "Archivage obligatoire du relevé PDF d'origine",
          detail: "Le FEC ou l'Excel facilite la saisie ; conservez toujours les relevés PDF originaux délivrés par la banque pendant la durée légale.",
        },
      ],
      retentionLabel: "Délai légal de conservation",
      retentionLaw: "6 ans sur le plan fiscal (Art. L102 B du LPF) et 10 ans au titre du Code de commerce (Art. L123-22) pour les pièces comptables et relevés bancaires.",
      schemaLabel: "Formats comptables générés",
      importSchema: "FEC DGFiP (.txt UTF-8, séparateur |, 18 colonnes), Excel (.xlsx), CSV UTF-8 BOM, SWIFT MT940.",
      privacyLabel: "Posture de confidentialité",
      privacyPosture: "Analyse 100 % locale par pdfjs-dist sans envoi serveur ; masquage local des IBAN avant toute suggestion d'imputation.",
    },
    capabilitiesHeading: "Fonctionnalités clés pour les relevés bancaires français",
    capabilities: [
      "Analyse locale des relevés natifs BNP Paribas, Société Générale, Crédit Agricole, Caisse d'Épargne, LCL et Qonto.",
      "Détection automatique des montants 1.234,56 EUR et dates JJ/MM/AAAA sans décalage de colonnes.",
      "Contrôle mathématique Ancien Solde + Crédits − Débits = Nouveau Solde sur chaque page.",
      "Export natif FEC 18 colonnes conforme à la structure DGFiP (JournalCode BQ, compte 512000).",
      "Création de classeurs Excel (.xlsx) avec vraies colonnes numériques et CSV UTF-8 BOM sans accents cassés.",
      "Mode hors ligne strict (0 octet) ou catégorisation assistée après anonymisation locale des IBAN.",
    ],
    scopeHeading: "Périmètre couvert et limites transparentes",
    inScopeTitle: "Inclus dans ce convertisseur français",
    inScope: [
      "Extraction 100 % navigateur (pdfjs-dist) avec garantie 0 octet envoyé en mode Classique.",
      "Contrôle automatique de l'équilibre du solde sur plusieurs pages de relevés.",
      "Exports FEC (.txt), Excel (.xlsx), CSV UTF-8 BOM et MT940 (.sta) en un clic.",
      "15 premières lignes gratuites puis packs de crédits sans abonnement récurrent.",
    ],
    outScopeTitle: "Points à vérifier avant import définitif",
    outScope: [
      "Les relevés papier scannés en image basse résolution nécessitent une reconnaissance OCR préalable.",
      "Les PDF protégés par mot de passe doivent être déverrouillés localement avant dépôt.",
      "Le FEC généré correspond au journal bancaire 512000 : les comptes de contrepartie et la TVA restent validés par votre expert-comptable.",
      "Ne remplace pas un connecteur bancaire DSP2 temps réel ; conçu pour les relevés PDF historiques et clôtures.",
    ],
    personasHeading: "Qui utilise LocalBankPDF en comptabilité française ?",
    scenarioLabel: "Contexte :",
    outcomeLabel: "Résultat :",
    takeawayLabel: "Gain concret :",
    personas: [
      {
        role: "Collaborateur en cabinet d'expertise comptable",
        badge: "Reprise FEC & bilan",
        scenario: "Récupère 12 relevés PDF BNP Paribas d'un nouveau client dont la synchronisation bancaire a expiré.",
        outcome: "Convertit toute l'année en local, confirme un écart de 0,00 EUR et importe un journal propre dans Sage ou Pennylane.",
        takeaway: "Évite des heures de ressaisie manuelle en période fiscale.",
      },
      {
        role: "DAF / Contrôleur financier de PME",
        badge: "Conformité RGPD interne",
        scenario: "La politique sécurité interdit formellement d'envoyer les relevés de paie et fournisseurs sur un outil PDF en ligne.",
        outcome: "Exécute le convertisseur en mode hors ligne local et exporte des classeurs Excel vérifiés pour le rapprochement.",
        takeaway: "Zéro fuite de données financières et aucune demande d'avenant RGPD.",
      },
      {
        role: "Dirigeant SASU / EURL & indépendant",
        badge: "Préparation TVA & bilan",
        scenario: "Doit trier rapidement ses frais professionnels et encaissements clients sur un compte Société Générale avant remise au comptable.",
        outcome: "Obtient un fichier Excel/CSV propre avec libellés complets et soldes vérifiés en quelques secondes.",
        takeaway: "Dossier bancaire clair et honoraires de saisie réduits.",
      },
    ],
    pricingHeading: "Packs de crédits uniques — sans abonnement mensuel",
    pricingSub:
      "Vérifiez gratuitement vos 15 premières lignes sur votre logiciel comptable, puis débloquez vos relevés complets avec des crédits permanents.",
    pricingCtaPrefix: "Choisir",
    pricingUnitLabel: "paiement unique · pages",
    faqHeading: "Questions fréquentes — Relevé bancaire PDF vers FEC & Excel",
    faqs: [
      {
        q: "Mes relevés BNP Paribas ou Société Générale sont-ils envoyés sur vos serveurs ?",
        a: "Jamais. En mode Classique, le traitement s'effectue à 100 % dans votre navigateur (0 octet transmis). Vos IBAN et opérations bancaires restent sur votre ordinateur.",
      },
      {
        q: "Le fichier FEC exporté contient-il bien les 18 colonnes obligatoires de la DGFiP ?",
        a: "Oui. Il inclut les 18 colonnes réglementaires séparées par le caractère pipe (|) avec dates au format AAAAMMJJ et décimales françaises à la virgule.",
      },
      {
        q: "Comment sont gérés les libellés bancaires qui s'étendent sur plusieurs lignes ?",
        a: "Le moteur analyse les coordonnées (x, y) du PDF et reconstruit la ligne comptable puis vérifie le solde progressif pour garantir qu'aucune opération n'a été perdue.",
      },
      {
        q: "Puis-je importer le fichier dans Pennylane, Sage, Cegid ou Excel ?",
        a: "Oui. Utilisez le format FEC (.txt) ou CSV UTF-8 BOM pour les logiciels comptables français, et le format Excel (.xlsx) natif pour vos tableaux de rapprochement.",
      },
      {
        q: "Les crédits achetés expirent-ils à la fin du mois ?",
        a: "Non. Les packs de crédits LocalBankPDF sont des achats uniques sans abonnement et restent valables sans limite de durée.",
      },
      {
        q: "Dois-je conserver le relevé PDF original après conversion ?",
        a: "Oui. Conformément au Code de commerce (10 ans) et au LPF (6 ans), archivez toujours les relevés bancaires PDF originaux fournis par votre banque.",
      },
    ],
    noticeHeading: "Notice RGPD et validation comptable",
    noticeBody:
      "LocalBankPDF analyse vos relevés PDF exclusivement en local dans la mémoire de votre navigateur en mode hors ligne. Vérifiez toujours les totaux et soldes finaux face au relevé officiel de votre banque avant dépôt fiscal.",
    privacyLinkLabel: "Politique de confidentialité",
    termsLinkLabel: "Conditions d'utilisation",
    relatedHeading: "Autres convertisseurs bancaires européens et nordiques",
    relatedGlobalHeading: "Convertisseurs par banque et format comptable",
  },

  // 2: ES — Archetype 2
  {
    locale: "es",
    htmlLang: "es",
    slug: "extracto-bancario-pdf-a-excel",
    countryName: "Spain",
    nativeCountryName: "España",
    currency: "EUR",
    region: "eu",
    defaultFormat: "xlsx",
    layoutVariant: 2,
    shortFooterLabel: "ES · Extracto PDF → Excel/N43",
    banksHighlight: "Santander, BBVA, CaixaBank, Sabadell",
    formatsHighlight: "Excel (.xlsx) · CSV · MT940 / Norma 43 ready",
    title: "Convertir Extracto Bancario PDF a Excel y CSV localmente (Santander, BBVA) | LocalBankPDF",
    metaDescription:
      "Convierte extractos bancarios PDF de Banco Santander, BBVA y CaixaBank a Excel (.xlsx) y CSV 100 % localmente en tu navegador sin subir archivos. RGPD / AEAT y cuadre automático de saldos.",
    eyebrow: "España · EUR · 0 Bytes Subidos · RGPD / LOPDGDD & AEAT",
    h1: "Convertir extracto bancario PDF a Excel y CSV — 100 % en local",
    lead:
      "Extrae movimientos de Santander, BBVA, CaixaBank y Banco Sabadell directamente en la memoria de tu navegador. Cuadramos saldo inicial, cargos, abonos y saldo final con 0,00 EUR de descuadre.",
    breadcrumbs: {
      home: "Inicio",
      localeLabel: "Español",
      current: "Extracto PDF → Excel y CSV",
    },
    trustBadges: [
      "0 bytes subidos (RGPD / LOPDGDD)",
      "Excel (.xlsx), CSV UTF-8 & MT940",
      "Cuadre matemático de saldo (Δ 0,00)",
      "Listo para A3, Sage, Holded y Norma 43",
    ],
    sampleLabel: "Banco Santander Empresas (ES · EUR)",
    sampleText: `Banco Santander Empresas Extracto Mensual
IBAN: ES91 0049 1500 0512 3456 7892   Divisa: EUR
Saldo Inicial a 31/10/2026: 14.850,00 EUR
03/11/2026  TRANSFERENCIA RECIBIDA ESTUDIO SOL FACT-812    +5.400,00   20.250,00
07/11/2026  RECIBO ALQUILER OFICINA MADRID NOV             -1.250,00   19.000,00
10/11/2026  ADEUDO SEPA AMAZON WEB SERVICES EMEA             -245,50   18.754,50
14/11/2026  CARGO SEGURIDAD SOCIAL AUTONOMOS               -1.480,25   17.274,25
19/11/2026  TRANSFERENCIA RECIBIDA CLIENTE LEVANTE SL      +3.100,00   20.374,25
24/11/2026  RECIBO TELEFONICA EMPRESAS FIBRA                  -89,90   20.284,35
28/11/2026  COMISION MANTENIMIENTO CUENTA EMPRESA             -18,00   20.266,35
Saldo Final a 30/11/2026: 20.266,35 EUR`,
    reconciliationNoteLabel: "Nota de conciliación:",
    reconciliationNote:
      "Comprueba Saldo Inicial + Abonos − Cargos = Saldo Final en cada apunte de Santander, BBVA y CaixaBank antes de importar a Excel, Holded, A3 o ContaSol.",
    ogImage: "/og/eu/es-extracto-bancario-pdf-a-excel.png",
    visuals: [
      {
        src: "/img-eu/es-extracto-bancario-pdf-a-excel/ledger.webp",
        title: "Extracción limpia de Santander, BBVA y CaixaBank",
        caption: "Fechas DD/MM/AAAA, conceptos SEPA, cargos y abonos con decimales españoles (1.234,56) y saldo verificado.",
        alt: "Tabla de movimientos bancarios extraída localmente de un extracto PDF español",
      },
      {
        src: "/img-eu/es-extracto-bancario-pdf-a-excel/reconcile.webp",
        title: "Bóveda local RGPD y control de cuadre fila por fila",
        caption: "Tus extractos con nóminas, pagos a la AEAT e IBANs nunca se envían a servidores externos.",
        alt: "Procesamiento local RGPD sin subida al servidor con verificación de saldo",
      },
      {
        src: "/img-eu/es-extracto-bancario-pdf-a-excel/export.webp",
        title: "Excel (.xlsx) nativo, CSV UTF-8 BOM y SWIFT MT940",
        caption: "Columnas listas para conciliación en Holded, A3asesor, Sage 50, ContaSol y flujos complementarios a Norma 43.",
        alt: "Exportación a Excel xlsx, CSV UTF-8 BOM y MT940 para contabilidad en España",
      },
    ],
    whyHeading: "Por qué gestorías y pymes en España convierten extractos PDF sin subirlos a la nube",
    whyLead:
      "Subir extractos bancarios de clientes con IBANs, nóminas y liquidaciones de la AEAT a conversores online supone un riesgo directo bajo RGPD y LOPDGDD. LocalBankPDF procesa todo en tu navegador.",
    whyParagraphs: [
      "Cuando un cliente envía el extracto trimestral en PDF de Santander, BBVA o CaixaBank en lugar del fichero Norma 43 (CSB 43), copiar y pegar en Excel corrompe los decimales con coma y descuadra los signos. Nuestro motor local reconstruye las coordenadas exactas del PDF y audita cada saldo.",
      "En Modo Clásico 100 % local no sale ni un solo byte de tu ordenador. Si deseas acelerar la clasificación de gastos, el Modo IA aplica un escudo local que oculta IBANs y números de cuenta antes de proponer cuentas contables.",
    ],
    specTitle: "Especificación España & Conciliación",
    specMetrics: [
      { label: "Bancos principales", value: "Santander, BBVA, CaixaBank, Sabadell" },
      { label: "Formato y divisa", value: "1.234,56 EUR · DD/MM/AAAA" },
      { label: "Exportación", value: "Excel (.xlsx) · CSV BOM · MT940" },
      { label: "Privacidad", value: "0 bytes subidos · RGPD / LOPDGDD" },
    ],
    visualsHeading: "Recorrido visual: del extracto PDF al Excel conciliado",
    visualsIntro:
      "Comprueba cómo LocalBankPDF extrae movimientos bancarios españoles en local, valida el saldo al céntimo y genera archivos listos para tu software contable.",
    stepsHeading: "Cómo pasar un extracto bancario PDF a Excel en 3 pasos",
    steps: [
      {
        num: "01",
        title: "Arrastra tu extracto PDF de Santander, BBVA o CaixaBank",
        detail: "Selecciona uno o varios archivos PDF en tu equipo. El motor pdfjs-dist extrae los movimientos localmente sin subir nada al servidor.",
      },
      {
        num: "02",
        title: "Confirma el cuadre matemático del saldo (Δ 0,00 EUR)",
        detail: "Verifica que Saldo Inicial + Abonos − Cargos coincide exactamente con el Saldo Final impreso en el documento.",
      },
      {
        num: "03",
        title: "Descarga Excel (.xlsx), CSV UTF-8 BOM o SWIFT MT940",
        detail: "Prueba gratis las primeras 15 filas en tu programa contable y desbloquea meses completos con paquetes de créditos de pago único.",
      },
    ],
    compliance: {
      jurisdiction: "España (ES)",
      statuteBadge: "RGPD / LOPDGDD · Art. 30 C.Com · AEAT / PGC",
      heading: "Cumplimiento RGPD, conservación AEAT y conciliación contable en España",
      summary:
        "Las asesorías fiscales y pymes españolas deben proteger los datos bancarios conforme al RGPD y la LOPDGDD (Ley Orgánica 3/2018), manteniendo además la trazabilidad exigida por el Código de Comercio y la Agencia Tributaria (AEAT).",
      rules: [
        {
          code: "RGPD / LOPDGDD",
          title: "Tratamiento 100 % en memoria local del navegador",
          detail: "En Modo Clásico no existe transferencia internacional ni almacenamiento en servidores de terceros (0 bytes enviados).",
        },
        {
          code: "Art. 30 C.Com",
          title: "Conservación de 6 años de documentación mercantil",
          detail: "El Excel o CSV agiliza la conciliación bancaria; conserva siempre los PDF bancarios originales durante el plazo legal mercantil y fiscal.",
        },
        {
          code: "Norma 43 / Excel",
          title: "Alternativa rápida cuando falta el fichero CSB 43",
          detail: "Genera hojas Excel (.xlsx) y CSV limpios con fecha, concepto, debe, haber y saldo compatibles con Holded, A3, Sage, Contaplus y ContaSol.",
        },
        {
          code: "Cuadre Δ 0,00",
          title: "Auditoría automática de saldo acumulado",
          detail: "Detecta saltos de página o comisiones perdidas antes del cierre trimestral de IVA (Modelo 303) e IRPF.",
        },
      ],
      retentionLabel: "Plazo legal de conservación",
      retentionLaw: "4 años a efectos fiscales (Art. 66 Ley General Tributaria / AEAT) y 6 años a efectos mercantiles (Art. 30 Código de Comercio).",
      schemaLabel: "Formatos contables soportados",
      importSchema: "Excel (.xlsx) con columnas numéricas reales, CSV UTF-8 BOM (compatible ñ y tildes), SWIFT MT940 (.sta) y OFX 2.2.",
      privacyLabel: "Postura de privacidad",
      privacyPosture: "0 bytes subidos en modo local; escudo de anonimización de IBAN antes de cualquier categorización asistida.",
    },
    capabilitiesHeading: "Qué puedes conciliar y exportar desde extractos bancarios españoles",
    capabilities: [
      "Extrae extractos PDF digitales de Santander, BBVA, CaixaBank, Sabadell, Bankinter, ING y Revolut en local.",
      "Normaliza importes europeos (1.234,56 EUR) y fechas DD/MM/AAAA sin errores de formato regional en Excel.",
      "Audita matemáticamente saldo inicial, abonos, cargos y saldo final marcando cualquier descuadre.",
      "Exporta libros Excel (.xlsx) reales y CSV UTF-8 BOM conservando eñes (ñ) y acentos españoles intactos.",
      "Genera SWIFT MT940 (.sta), QuickBooks, Xero y OFX 2.2 para ERP y software de gestión en la nube.",
      "Permite trabajar 100 % sin conexión o pre-clasificar movimientos con ocultación local de IBANs.",
    ],
    scopeHeading: "Alcance del conversor y límites honestos",
    inScopeTitle: "Incluido en esta herramienta local",
    inScope: [
      "Extracción PDF 100 % en el navegador con garantía de 0 bytes subidos en Modo Clásico.",
      "Comprobación automática de saldo fila a fila para evitar descuadres antes del cierre.",
      "Exportación directa a Excel (.xlsx), CSV UTF-8 BOM, MT940 y OFX 2.2.",
      "Primeras 15 filas gratis sin registro; créditos de pago único que nunca caducan.",
    ],
    outScopeTitle: "Cuándo necesitas un paso previo",
    outScope: [
      "Extractos en papel escaneados como imagen o fotografías borrosas requieren OCR previo antes de extraer tablas.",
      "PDFs cifrados con contraseña deben desbloquearse localmente antes de arrastrarlos.",
      "Las sugerencias contables no sustituyen la validación fiscal de tu asesoría para modelos de la AEAT.",
      "No sustituye la descarga directa de ficheros Norma 43 en banca online cuando el banco aún permite exportarlos.",
    ],
    personasHeading: "Quién ahorra horas cada trimestre con LocalBankPDF en España",
    scenarioLabel: "Situación:",
    outcomeLabel: "Resultado:",
    takeawayLabel: "Beneficio clave:",
    personas: [
      {
        role: "Asesor contable en gestoría",
        badge: "Cierre trimestral IVA",
        scenario: "Recibe extractos PDF de CaixaBank y BBVA de autónomos que no descargaron el archivo Norma 43 a tiempo.",
        outcome: "Convierte los 3 meses en minutos con saldo cuadrado al céntimo y sube el Excel directo a su programa contable.",
        takeaway: "Elimina la picada manual de cientos de líneas antes del día 20.",
      },
      {
        role: "Responsable financiero de PYME",
        badge: "Cumplimiento RGPD / LOPDGDD",
        scenario: "Debe conciliar cuentas con pagos de nóminas y Seguridad Social sin subir PDFs confidenciales a servidores externos.",
        outcome: "Procesa todo en modo local offline y archiva los libros Excel junto a los PDF bancarios originales.",
        takeaway: "Máxima seguridad jurídica sin contratos adicionales con terceros.",
      },
      {
        role: "Autónomo o fundador e-commerce",
        badge: "Control de tesorería",
        scenario: "Necesita unificar movimientos de Santander y Revolut en una sola hoja Excel para revisar gastos deducibles.",
        outcome: "Genera archivos Excel y CSV limpios con decimales listos para tablas dinámicas y envío a su gestor.",
        takeaway: "Contabilidad ordenada en menos de 5 minutos al mes.",
      },
    ],
    pricingHeading: "Paquetes de créditos de pago único — sin suscripciones",
    pricingSub:
      "Descarga gratis las primeras 15 filas de cualquier extracto para validar el formato. Desbloquea extractos largos y lotes con créditos sin caducidad.",
    pricingCtaPrefix: "Elegir",
    pricingUnitLabel: "pago único · páginas",
    faqHeading: "Preguntas frecuentes — Extracto bancario PDF a Excel",
    faqs: [
      {
        q: "¿Se suben mis extractos de Santander, BBVA o CaixaBank a internet?",
        a: "No. En Modo Clásico todo el análisis del PDF y la generación del archivo Excel o CSV ocurre dentro de tu navegador (0 bytes subidos).",
      },
      {
        q: "¿Funciona si mi banco no me deja descargar el fichero Norma 43 de meses antiguos?",
        a: "Sí. Este conversor está pensado precisamente para extractos históricos en PDF: extrae fechas, conceptos, importes y saldos en Excel/CSV listos para importar.",
      },
      {
        q: "¿Conserva correctamente los decimales con coma (1.234,56) y las tildes?",
        a: "Sí. Detectamos automáticamente el formato numérico europeo y exportamos números reales en Excel (.xlsx) y UTF-8 BOM en CSV para que ñ y acentos se vean perfectos.",
      },
      {
        q: "¿Cómo sé si falta algún movimiento en un extracto de varias páginas?",
        a: "Nuestro motor verifica fila por fila que Saldo Anterior + Abono − Cargo = Saldo Actual y marca en ámbar cualquier línea con descuadre.",
      },
      {
        q: "¿Tengo que pagar una suscripción mensual?",
        a: "No. Puedes probar 15 filas gratis y, si necesitas convertir lotes grandes, los paquetes de créditos son de pago único y no caducan.",
      },
      {
        q: "¿Puedo exportar también en SWIFT MT940 u OFX?",
        a: "Sí. Además de Excel (.xlsx) y CSV, puedes cambiar el formato de salida con un clic a MT940 (.sta), OFX 2.2, Xero o QuickBooks.",
      },
    ],
    noticeHeading: "Aviso de privacidad local y conciliación",
    noticeBody:
      "LocalBankPDF analiza tus extractos PDF localmente en la memoria del navegador en Modo Clásico. Contrasta siempre los saldos exportados con el documento original de tu entidad antes de presentar impuestos.",
    privacyLinkLabel: "Política de privacidad",
    termsLinkLabel: "Términos de servicio",
    relatedHeading: "Otros conversores bancarios de Europa y países nórdicos",
    relatedGlobalHeading: "Conversores por banco y formato internacional",
  },

  // 3: PL — Archetype 3
  {
    locale: "pl",
    htmlLang: "pl",
    slug: "wyciag-bankowy-pdf-do-excel",
    countryName: "Poland",
    nativeCountryName: "Polska",
    currency: "PLN",
    region: "eu",
    defaultFormat: "xlsx",
    layoutVariant: 3,
    shortFooterLabel: "PL · Wyciąg PDF → Excel/JPK",
    banksHighlight: "PKO BP, mBank, ING Bank Śląski, Santander PL",
    formatsHighlight: "Excel (.xlsx) · CSV UTF-8 BOM · MT940 (.sta)",
    title: "Konwerter wyciągu bankowego PDF do Excel, CSV i MT940 lokalnie (PKO BP, mBank) | LocalBankPDF",
    metaDescription:
      "Zamień wyciąg bankowy PDF z PKO BP, mBanku i ING w czysty plik Excel (.xlsx), CSV lub MT940 w 100% lokalnie w przeglądarce. Zgodność z RODO, przygotowanie pod JPK_WB i Comarch Optima.",
    eyebrow: "Polska · PLN · 0 bajtów na serwer · RODO & weryfikacja salda",
    h1: "Konwertuj wyciąg bankowy PDF do Excela, CSV i MT940 — w 100% lokalnie",
    lead:
      "Wyodrębniaj operacje z wyciągów PKO BP, mBank, ING Bank Śląski i Pekao bezpośrednio w pamięci przeglądarki. Automatycznie sprawdzamy saldo początkowe, uznania, obciążenia i saldo końcowe w PLN.",
    breadcrumbs: {
      home: "Strona główna",
      localeLabel: "Polski",
      current: "Wyciąg PDF → Excel i MT940",
    },
    trustBadges: [
      "0 bajtów wysyłanych (RODO Art. 32)",
      "Excel (.xlsx), CSV BOM & MT940 (.sta)",
      "Kontrola salda w PLN (Δ 0,00)",
      "Gotowe pod Comarch Optima, Symfonię i JPK_WB",
    ],
    sampleLabel: "PKO BP iPKO Biznes (PL · PLN)",
    sampleText: `PKO Bank Polski Wyciag Bankowy Nr 2026/11
IBAN: PL61 1090 1014 0000 0712 1981 2874   Waluta: PLN
Saldo poczatkowe na dzien 31.10.2026: 38.500,00 PLN
03.11.2026  PRZELEW ELIXIR STUDIO KRAKOW FV/2026/114       +18.450,00   56.950,00
06.11.2026  PRZELEW ZUS SKLADKI SPOLECZNE 10/2026           -4.920,50   52.029,50
10.11.2026  PRZELEW NAJEM BIURA WARSZAWA LISTOPAD           -6.200,00   45.829,50
14.11.2026  PLATNOSC KARTA AWS EMEA CLOUD HOSTING           -1.340,80   44.488,70
19.11.2026  PRZELEW PRZYCHODZACY NORDIC LOGISTICS SP Z OO  +12.300,00   56.788,70
25.11.2026  PRZELEW PODATEK VAT-7 URZAD SKARBOWY            -3.180,00   53.608,70
29.11.2026  OPLATA ZA PROWADZENIE RACHUNKU FIRMOWEGO           -25,00   53.583,70
Saldo koncowe na dzien 30.11.2026: 53.583,70 PLN`,
    reconciliationNoteLabel: "Weryfikacja salda:",
    reconciliationNote:
      "Sprawdza Saldo początkowe + Uznania − Obciążenia = Saldo końcowe w każdym wierszu wyciągu PKO BP, mBanku i ING przed importem do Excela, Optimy lub MT940.",
    ogImage: "/og/eu/pl-wyciag-bankowy-pdf-do-excel.png",
    visuals: [
      {
        src: "/img-eu/pl-wyciag-bankowy-pdf-do-excel/ledger.webp",
        title: "Czysta tabela transakcji PKO BP, mBank i ING (PLN)",
        caption: "Daty DD.MM.RRRR, wielowierszowe opisy przelewów ELIXIR/ZUS/US, kwoty w PLN i zweryfikowane saldo końcowe.",
        alt: "Tabela operacji bankowych PLN wyodrębniona lokalnie z wyciągu PDF",
      },
      {
        src: "/img-eu/pl-wyciag-bankowy-pdf-do-excel/reconcile.webp",
        title: "Lokalny skarbiec RODO i matematyczna kontrola salda",
        caption: "Zero przesyłania plików PDF na serwery zewnętrzne — numery kont, wynagrodzenia i kontrahenci zostają na dysku.",
        alt: "Lokalna architektura RODO zero upload z automatyczną weryfikacją salda",
      },
      {
        src: "/img-eu/pl-wyciag-bankowy-pdf-do-excel/export.webp",
        title: "Eksport Excel (.xlsx), CSV UTF-8 BOM oraz SWIFT MT940",
        caption: "Polskie znaki diakrytyczne (ą, ć, ę, ł, ń, ó, ś, ź, ż) zachowane bez błędów kodowania — gotowe pod Optimę, Enovę i JPK_WB.",
        alt: "Eksport wyciągu bankowego do Excel xlsx, CSV UTF-8 BOM i MT940 dla księgowości w Polsce",
      },
    ],
    whyHeading: "Dlaczego biura rachunkowe w Polsce konwertują wyciągi PDF lokalnie",
    whyLead:
      "Wysyłanie wyciągów bankowych klientów z numerami rachunków, przelewami ZUS i wynagrodzeniami do przypadkowych konwerterów w chmurze narusza zasady minimalizacji danych RODO. LocalBankPDF działa w 100% w Twojej przeglądarce.",
    whyParagraphs: [
      "Gdy klient dostarcza wyłącznie archiwalne PDF-y z PKO BP, mBanku lub ING zamiast pliku MT940, ręczne kopiowanie do Excela psuje polskie przecinki dziesiętne i rozbija tytuły przelewów na osobne wiersze. Nasz lokalny silnik pdfjs-dist odczytuje współrzędne (x, y) tekstu i sprawdza zgodność salda po każdej operacji.",
      "W trybie Klasycznym Offline żadne dane nie opuszczają Twojego komputera (0 bajtów w sieci). Jeśli korzystasz ze wsparcia AI do wstępnej dekretacji, lokalna tarcza najpierw zamazuje numery IBAN, rachunki i adresy e-mail.",
    ],
    specTitle: "Specyfikacja Polska (PLN) & Księgowość",
    specMetrics: [
      { label: "Obsługiwane banki", value: "PKO BP, mBank, ING, Pekao, Santander" },
      { label: "Waluta i format", value: "12.450,80 PLN · DD.MM.RRRR" },
      { label: "Eksport księgowy", value: "Excel (.xlsx) · CSV BOM · MT940" },
      { label: "Prywatność", value: "0 bajtów uploadu · Zgodne z RODO" },
    ],
    visualsHeading: "Podgląd procesu: od wyciągu PDF do uzgodnionego pliku Excel i MT940",
    visualsIntro:
      "Zobacz, jak LocalBankPDF lokalnie dekoduje polskie wyciągi bankowe, sprawdza równanie salda do grosza i generuje czyste pliki księgowe.",
    stepsHeading: "Jak przekonwertować wyciąg bankowy PDF do Excela w 3 krokach",
    steps: [
      {
        num: "01",
        title: "Upuść plik PDF z PKO BP, mBanku lub ING lokalnie",
        detail: "Przeciągnij jeden lub wiele wyciągów PDF do okna przeglądarki. Analiza uruchamia się natychmiast w pamięci RAM komputera (0 bajtów wysyłanych na serwer).",
      },
      {
        num: "02",
        title: "Sprawdź zielony status uzgodnienia salda (Δ 0,00 PLN)",
        detail: "Silnik porównuje Saldo początkowe + Uznania − Obciążenia z Saldem końcowym i podświetla ewentualne braki lub ucięte wiersze.",
      },
      {
        num: "03",
        title: "Pobierz Excel (.xlsx), CSV UTF-8 BOM lub SWIFT MT940 (.sta)",
        detail: "Pierwsze 15 wierszy pobierzesz od razu za darmo, aby przetestować import w Comarch Optima, Symfonii, wFirmie lub Excelu.",
      },
    ],
    compliance: {
      jurisdiction: "Polska (PL)",
      statuteBadge: "RODO (Art. 5/32) · Ustawa o rachunkowości · JPK_WB",
      heading: "Zgodność z RODO, archiwizacja dokumentów (5 lat) i przygotowanie pod JPK_WB",
      summary:
        "Polskie biura rachunkowe oraz działy finansowe muszą jednocześnie chronić dane osobowe kontrahentów i pracowników zgodnie z RODO oraz utrzymywać kompletną, uzgodnioną ewidencję bankową pod kątem Ustawy o rachunkowości i struktur JPK_WB.",
      rules: [
        {
          code: "RODO Art. 32",
          title: "Brak przekazywania plików PDF do zewnętrznej chmury",
          detail: "Tryb Klasyczny przetwarza wyciągi wyłącznie w lokalnej pamięci przeglądarki — brak konieczności powierzania wyciągów zewnętrznemu serwerowi.",
        },
        {
          code: "JPK_WB / MT940",
          title: "Uporządkowane dane pod import do ERP i księgowości",
          detail: "Czyste kolumny daty, opisu, kwoty i salda w Excel (.xlsx) oraz MT940 (.sta) przyspieszają uzgodnienia w Comarch Optima, Enova365, Symfonii i Insercie.",
        },
        {
          code: "UoR 5 lat",
          title: "Obowiązkowe przechowywanie oryginalnych wyciągów PDF",
          detail: "Wygenerowany arkusz Excel lub MT940 usprawnia księgowanie — oryginalne pliki PDF z banku należy archiwizować przez 5 lat podatkowych (Ordynacja podatkowa / UoR).",
        },
        {
          code: "UTF-8 BOM",
          title: "Pełna obsługa polskich znaków bez krzaków",
          detail: "Eksport CSV zawiera znacznik UTF-8 BOM, dzięki czemu polski Microsoft Excel otwiera znaki ą, ć, ę, ł, ń, ó, ś, ź, ż bez błędów.",
        },
      ],
      retentionLabel: "Ustawowy okres przechowywania",
      retentionLaw: "5 lat licząc od końca roku kalendarzowego, w którym upłynął termin płatności podatku (Ordynacja podatkowa oraz art. 74 Ustawy o rachunkowości).",
      schemaLabel: "Obsługiwane formaty eksportu",
      importSchema: "Excel (.xlsx), CSV UTF-8 BOM, SWIFT MT940 (.sta) dla Comarch Optima / Symfonia / Enova365 / Insert Rewizor oraz OFX 2.2.",
      privacyLabel: "Architektura ochrony danych",
      privacyPosture: "0 bajtów wysyłanych w trybie offline; lokalne maskowanie numerów IBAN i rachunków przed opcjonalną kategoryzacją AI.",
    },
    capabilitiesHeading: "Możliwości konwertera dla polskich wyciągów bankowych",
    capabilities: [
      "Lokalny odczyt tekstowych wyciągów PDF z PKO BP, mBanku, ING Banku Śląskiego, Banku Pekao, Alior Banku i Santandera.",
      "Rozpoznawanie waluty PLN, kwot z przecinkiem (18.450,00 PLN) oraz dat DD.MM.RRRR.",
      "Automatyczna weryfikacja równania salda początkowego i końcowego dla każdego wiersza wyciągu.",
      "Eksport natywnych plików Excel (.xlsx) z prawdziwymi kolumnami liczbowymi gotowymi do tabel przestawnych.",
      "Generowanie plików SWIFT MT940 (.sta) oraz CSV UTF-8 BOM z pełnym wsparciem polskich liter.",
      "Praca całkowicie offline lub opcjonalna kategoryzacja z lokalną anonimizacją numerów rachunków.",
    ],
    scopeHeading: "Zakres działania i uczciwe ograniczenia",
    inScopeTitle: "Co otrzymujesz w LocalBankPDF",
    inScope: [
      "100% lokalne parsowanie PDF w przeglądarce bez wysyłania wyciągów na serwer.",
      "Automatyczną kontrolę arytmetyczną salda narastającego (Δ 0,00 PLN).",
      "Eksport do Excel (.xlsx), CSV UTF-8 BOM, MT940 (.sta), QuickBooks, Xero i OFX.",
      "Darmowy eksport pierwszych 15 wierszy oraz bezterminowe jednorazowe pakiety kredytów.",
    ],
    outScopeTitle: "Kiedy potrzebny jest dodatkowy krok",
    outScope: [
      "Skany papierowych wyciągów zapisane jako obrazy bez warstwy tekstowej wymagają wcześniejszego OCR.",
      "Wyciągi zabezpieczone hasłem należy odblokować lokalnie przed wgraniem do narzędzia.",
      "Sugestie dekretacji AI mają charakter pomocniczy — ostateczną kwalifikację VAT/CIT weryfikuje księgowy.",
      "Narzędzie nie generuje podpisanych plików XML JPK_WB bezpośrednio dla urzędu, lecz dostarcza uzgodnione dane źródłowe (Excel/MT940) do systemu księgowego.",
    ],
    personasHeading: "Kto korzysta z LocalBankPDF w polskiej księgowości",
    scenarioLabel: "Scenariusz:",
    outcomeLabel: "Rezultat:",
    takeawayLabel: "Korzyść:",
    personas: [
      {
        role: "Samodzielna księgowa w biurze rachunkowym",
        badge: "Import do Optimy / Rewizora",
        scenario: "Klient przekazał 12 miesięcznych wyciągów PKO BP wyłącznie w PDF po zamknięciu starego rachunku.",
        outcome: "W kilka minut uzyskuje kompletny plik Excel i MT940 z uzgodnionym saldem bez przepisywania setek przelewów.",
        takeaway: "Oszczędność całego popołudnia i zero ryzyka wycieku danych RODO.",
      },
      {
        role: "Dyrektor finansowy w spółce z o.o.",
        badge: "Bezpieczeństwo RODO",
        scenario: "Polityka bezpieczeństwa zakazuje przesyłania wyciągów z listą płac do zewnętrznych narzędzi online.",
        outcome: "Zespół korzysta z lokalnego trybu offline w przeglądarce i przekazuje sprawdzone zestawienia do audytu.",
        takeaway: "Pełna kontrola nad danymi wrażliwymi bez dodatkowych umów powierzenia.",
      },
      {
        role: "Przedsiębiorca JDG / e-commerce",
        badge: "Rozliczenie miesięczne",
        scenario: "Potrzebuje zestawić wpływy z kilku kont (mBank, ING, Revolut) w jednym arkuszu Excel przed wysłaniem do księgowości.",
        outcome: "Generuje gotowe arkusze z poprawnymi liczbami i polskimi znakami w mniej niż minutę.",
        takeaway: "Mniej pomyłek i szybsze rozliczenie VAT oraz PIT.",
      },
    ],
    pricingHeading: "Jednorazowe pakiety kredytów — zero subskrypcji",
    pricingSub:
      "Pobierz pierwsze 15 wierszy każdego wyciągu za darmo i sprawdź poprawność kolumn. Pełne wielostronicowe wyciągi odblokujesz bezterminowym pakietem.",
    pricingCtaPrefix: "Wybierz",
    pricingUnitLabel: "jednorazowo · stron",
    faqHeading: "Najczęstsze pytania — Wyciąg bankowy PDF do Excela",
    faqs: [
      {
        q: "Czy moje wyciągi z PKO BP, mBanku lub ING są wysyłane na serwer?",
        a: "Nie. W trybie Klasycznym cała konwersja odbywa się lokalnie w pamięci przeglądarki (0 bajtów w sieci), co spełnia surowe wymagania RODO.",
      },
      {
        q: "Czy polskie znaki (ą, ć, ę, ł, ń, ó, ś, ź, ż) będą poprawnie wyświetlane w Excelu?",
        a: "Tak. Generujemy natywne pliki .xlsx oraz CSV z kodowaniem UTF-8 BOM, dzięki czemu Microsoft Excel i oprogramowanie księgowe w Polsce poprawnie wyświetlają wszystkie znaki.",
      },
      {
        q: "Czy mogę wyeksportować plik MT940 do Comarch Optima lub Symfonii?",
        a: "Tak. Jednym kliknięciem przełączysz format wyjściowy na SWIFT MT940 (.sta) ze standardowymi tagami :60F:, :61:, :86: i :62F:.",
      },
      {
        q: "Jak działa kontrola zgodności salda w PLN?",
        a: "Dla każdego wiersza silnik oblicza oczekiwane saldo (poprzednie saldo + uznanie − obciążenie) i porównuje je z kwotą na wyciągu, sygnalizując każdą rozbieżność.",
      },
      {
        q: "Czy muszę wykupić miesięczny abonament?",
        a: "Nie. Pierwsze 15 wierszy jest bezpłatne, a większe pakiety stron są jednorazowe i nigdy nie wygasają.",
      },
      {
        q: "Czy narzędzie obsługuje również wyciągi walutowe EUR i USD?",
        a: "Tak. Automatycznie wykrywamy PLN, EUR, USD, GBP, CHF oraz waluty skandynawskie i dopasowujemy formatowanie liczb.",
      },
    ],
    noticeHeading: "Informacja o prywatności lokalnej i księgowości",
    noticeBody:
      "LocalBankPDF przetwarza pliki PDF wyłącznie lokalnie w przeglądarce w trybie offline. Przed złożeniem deklaracji podatkowych zawsze porównaj sumy kontrolne z oryginalnym wyciągiem z banku.",
    privacyLinkLabel: "Polityka prywatności",
    termsLinkLabel: "Regulamin",
    relatedHeading: "Inne europejskie i nordyckie konwertery wyciągów",
    relatedGlobalHeading: "Konwertery bankowe i formaty księgowe",
  },

  // 4: NL — Archetype 4
  {
    locale: "nl",
    htmlLang: "nl",
    slug: "bankafschrift-pdf-naar-excel",
    countryName: "Netherlands",
    nativeCountryName: "Nederland",
    currency: "EUR",
    region: "eu",
    defaultFormat: "mt940_sta",
    layoutVariant: 4,
    shortFooterLabel: "NL · Bankafschrift → MT940/Excel",
    banksHighlight: "ING, Rabobank, ABN AMRO, bunq",
    formatsHighlight: "SWIFT MT940 (.sta) · Exact Online · Excel (.xlsx)",
    title: "Bankafschrift PDF naar Excel & MT940 omzetten (ING, Rabobank, ABN AMRO) | LocalBankPDF",
    metaDescription:
      "Zet bankafschrift-PDF's van ING, Rabobank en ABN AMRO 100% lokaal in de browser om naar SWIFT MT940 (.sta) voor Exact Online, Twinfield en Excel (.xlsx). AVG-proof met 0 bytes upload.",
    eyebrow: "Nederland · EUR · 0 bytes geüpload · AVG & Belastingdienst-proof",
    h1: "Bankafschrift PDF lokaal omzetten naar MT940 (Exact Online) & Excel",
    lead:
      "Converteer zakelijke PDF-afschriften van ING, Rabobank, ABN AMRO en bunq direct in je browsergeheugen. Elke transactie wordt automatisch gecontroleerd op beginsaldo en eindsaldo (Δ 0,00 EUR).",
    breadcrumbs: {
      home: "Home",
      localeLabel: "Nederlands",
      current: "Bankafschrift PDF → MT940 & Excel",
    },
    trustBadges: [
      "0 bytes geüpload (AVG Art. 32)",
      "SWIFT MT940 (.sta) voor Exact & Twinfield",
      "Automatische saldocontrole (Δ 0,00)",
      "Native Excel (.xlsx) & UTF-8 BOM CSV",
    ],
    sampleLabel: "ING Zakelijk (NL · EUR)",
    sampleText: `ING Bank Zakelijk Rekeningafschrift 2026/11
IBAN: NL91 INGB 0002 4455 88   Valuta: EUR
Beginsaldo per 31-10-2026: 22.140,60 EUR
03-11-2026  SEPA OVERBOEKING NOORDZEE STUDIO FACT-408      +7.260,00   29.400,60
06-11-2026  SEPA INCASSO BELASTINGDIENST BTW Q3            -2.450,00   26.950,60
10-11-2026  SEPA OVERBOEKING KANTOORHUUR AMSTERDAM         -1.825,40   25.125,20
14-11-2026  BETAALPAS AWS EMEA CLOUD SERVICES                -312,80   24.812,40
19-11-2026  SEPA OVERBOEKING DELFT ENGINEERING BV          +4.180,00   28.992,40
24-11-2026  SEPA INCASSO KPN ZAKELIJK INTERNET               -149,50   28.842,90
28-11-2026  KOSTEN ZAKELIJK PAKKET ING                        -19,90   28.823,00
Eindsaldo per 30-11-2026: 28.823,00 EUR`,
    reconciliationNoteLabel: "Saldocontrole-notitie:",
    reconciliationNote:
      "Verifieert Beginsaldo + Bij − Af = Eindsaldo per regel voor ING, Rabobank en ABN AMRO vóór import in Exact Online, Twinfield, Moneybird of Excel.",
    ogImage: "/og/eu/nl-bankafschrift-pdf-naar-excel.png",
    visuals: [
      {
        src: "/img-eu/nl-bankafschrift-pdf-naar-excel/ledger.webp",
        title: "Gestructureerde transactietabel uit ING, Rabobank & ABN AMRO",
        caption: "DD-MM-JJJJ data, SEPA-omschrijvingen over meerdere regels, komma-decimalen in EUR en sluitend saldo.",
        alt: "Nederlands bankafschrift lokaal omgezet naar gestructureerde Excel- en MT940-tabel",
      },
      {
        src: "/img-eu/nl-bankafschrift-pdf-naar-excel/reconcile.webp",
        title: "AVG Zero-Upload kluis in je eigen browser",
        caption: "Geen enkele kopie van je zakelijke afschriften verlaat je werkstation; geen verwerkersovereenkomst nodig.",
        alt: "AVG-proof lokale browser verwerking zonder serverupload met saldocontrole",
      },
      {
        src: "/img-eu/nl-bankafschrift-pdf-naar-excel/export.webp",
        title: "SWIFT MT940 (.sta) voor Exact Online, Twinfield & Excel",
        caption: "Geldige :20:, :25:, :60F:, :61:, :86: en :62F: tags naast schone .xlsx-werkmappen en CSV-bestanden.",
        alt: "SWIFT MT940 en Excel xlsx export gereed voor Exact Online en Twinfield",
      },
    ],
    whyHeading: "Waarom Nederlandse boekhouders bankafschriften lokaal omzetten naar MT940 en Excel",
    whyLead:
      "Het uploaden van zakelijke PDF-afschriften met IBAN's, loonbetalingen en Belastingdienst-kenmerken naar online cloudtools is onnodig AVG-risico. LocalBankPDF draait volledig lokaal in je browser.",
    whyParagraphs: [
      "Wanneer een oudere bankrekening gesloten is of een klant alleen PDF-maandafschriften van ING, Rabobank of ABN AMRO aanlevert, breekt handmatig kopiëren de Nederlandse komma-notatie (1.234,56 EUR) en meerregelige SEPA-omschrijvingen. Onze pdfjs-dist engine leest de exacte (x, y)-coördinaten uit en controleert elke tussenstand.",
      "In de Klassieke Offline Modus worden 0 bytes verzonden. Voor snellere grootboekcodering kun je optioneel de AI-modus met lokale IBAN-maskering inschakelen.",
    ],
    specTitle: "Nederland-Parser & MT940 Specificatie",
    specMetrics: [
      { label: "Banken (NL)", value: "ING, Rabobank, ABN AMRO, bunq" },
      { label: "Valuta & Datum", value: "1.234,56 EUR · DD-MM-JJJJ" },
      { label: "Standaardexport", value: "SWIFT MT940 (.sta) · XLSX · CSV" },
      { label: "Privacy", value: "0 bytes geüpload · AVG-proof" },
    ],
    visualsHeading: "Visuele walkthrough: van PDF-afschrift naar sluitende MT940 & Excel",
    visualsIntro:
      "Bekijk hoe LocalBankPDF Nederlandse bankafschriften lokaal controleert op 0,00 verschil en direct inleesbare bestanden opbouwt.",
    stepsHeading: "In 3 stappen een bankafschrift PDF omzetten naar MT940 of Excel",
    steps: [
      {
        num: "01",
        title: "Sleep je ING-, Rabobank- of ABN AMRO-PDF naar het venster",
        detail: "Selecteer één of meerdere lokale PDF-afschriften. De browser-engine extraheert direct alle regels zonder iets naar een server te sturen.",
      },
      {
        num: "02",
        title: "Controleer het groene saldoslot (Δ 0,00 EUR)",
        detail: "De rekenmodule checkt Beginsaldo + Bij − Af tegen het Eindsaldo op het afschrift en markeert afwijkingen direct.",
      },
      {
        num: "03",
        title: "Download SWIFT MT940 (.sta), Excel (.xlsx) of CSV",
        detail: "Test de eerste 15 regels direct gratis in Exact Online, Twinfield, Moneybird of SnelStart — zonder abonnement.",
      },
    ],
    compliance: {
      jurisdiction: "Nederland (NL)",
      statuteBadge: "AVG / GDPR · Art. 52 AWR (7 jaar) · SWIFT MT940",
      heading: "AVG-privacy, fiscale bewaarplicht (7 jaar) & Exact Online MT940-import",
      summary:
        "Administratiekantoren en ondernemers in Nederland moeten voldoen aan zowel de AVG voor financiële persoonsgegevens als de wettelijke fiscale bewaarplicht van de Belastingdienst.",
      rules: [
        {
          code: "AVG Art. 32",
          title: "Geen cloudverwerking van klant-bankafschriften",
          detail: "In de lokale offline modus worden 0 bytes verstuurd — gevoelige IBAN's en salarisstroken blijven strikt op je eigen pc.",
        },
        {
          code: "MT940 .STA",
          title: "Direct inleesbaar in Exact Online, Twinfield & SnelStart",
          detail: "Genereert gestructureerde SWIFT MT940-bestanden met :60F: beginsaldo, :61: boekingsregels, :86: omschrijvingen en :62F: eindsaldo.",
        },
        {
          code: "Art. 52 AWR",
          title: "7 jaar fiscale bewaarplicht voor originele PDF's",
          detail: "MT940 en Excel versnellen je boekhouding; bewaar de oorspronkelijke bank-PDF's altijd 7 jaar in je basisadministratie.",
        },
        {
          code: "Saldo Δ 0,00",
          title: "Sluitende aansluiting vóór btw-aangifte",
          detail: "Voorkomt dubbele of gemiste regels bij kwartaalafsluiting en controle door de accountant.",
        },
      ],
      retentionLabel: "Wettelijke bewaarplicht",
      retentionLaw: "7 jaar voor basisgegevens en bankafschriften volgens Art. 52 Algemene wet inzake rijksbelastingen (AWR) en Art. 2:10 BW (10 jaar voor onroerend goed).",
      schemaLabel: "Ondersteunde boekhoudformaten",
      importSchema: "SWIFT MT940 (.sta) voor Exact Online / Twinfield / SnelStart / Moneybird, Excel (.xlsx), UTF-8 BOM CSV en OFX 2.2.",
      privacyLabel: "Gegevensbescherming",
      privacyPosture: "100% lokale verwerking in het browsergeheugen (0 bytes upload); lokale IBAN-maskering bij optionele AI-hulp.",
    },
    capabilitiesHeading: "Wat je lokaal kunt omzetten en aansluiten voor Nederlandse banken",
    capabilities: [
      "Leest digitale PDF-bankafschriften van ING, Rabobank, ABN AMRO, SNS, ASN, Triodos en bunq lokaal uit.",
      "Herkent Nederlandse komma-decimalen (1.234,56 EUR) en datumnotaties DD-MM-JJJJ automatisch.",
      "Controleert Beginsaldo + Bij − Af = Eindsaldo op iedere pagina en signaleert verschillen.",
      "Exporteert geldige SWIFT MT940 (.sta)-bestanden voor Exact Online, Twinfield, AFAS en SnelStart.",
      "Bouwt echte OOXML Excel (.xlsx)-werkmappen en UTF-8 BOM CSV's zonder opmaakfouten.",
      "Ondersteunt zowel strikt 100% offline verwerken als geanonimiseerde AI-categorieën.",
    ],
    scopeHeading: "Wat inbegrepen is en waar grenzen liggen",
    inScopeTitle: "Inbegrepen in deze Nederlandse converter",
    inScope: [
      "100% lokale browser-extractie via pdfjs-dist zonder serverupload.",
      "Mathematische aansluiting van begin- en eindsaldo op elke regel.",
      "Export naar SWIFT MT940 (.sta), Excel (.xlsx), CSV, Xero en QuickBooks.",
      "Eerste 15 regels gratis testen; eenmalige creditpakketten zonder doorlopend abonnement.",
    ],
    outScopeTitle: "Wanneer een voorbereidende stap nodig is",
    outScope: [
      "Gescande papieren afschriften zonder tekstlaag vereisen eerst een OCR-bewerking.",
      "PDF's met een openingswachtwoord moeten eerst lokaal worden ontgrendeld.",
      "Boekingsvoorstellen blijven hulpmiddelen — btw-codes en grootboekrekeningen worden definitief door de boekhouder gecontroleerd.",
      "Geen live PSD2-bankkoppeling; speciaal gebouwd voor historische PDF-afschriften en jaarafsluitingen.",
    ],
    personasHeading: "Wie werkt maandelijks met LocalBankPDF in Nederland",
    scenarioLabel: "Situatie:",
    outcomeLabel: "Resultaat:",
    takeawayLabel: "Voordeel:",
    personas: [
      {
        role: "Boekhouder op een administratiekantoor",
        badge: "Exact Online MT940",
        scenario: "Een nieuwe BV-klant levert een volledig boekjaar Rabobank-afschriften aan als losse PDF-bestanden.",
        outcome: "Zet alle maanden lokaal om naar één sluitende reeks MT940-bestanden met 0,00 EUR verschil.",
        takeaway: "Bespaart een halve werkdag handmatig inkloppen bij de overstap.",
      },
      {
        role: "Controller bij een MKB-onderneming",
        badge: "AVG & Interne Audit",
        scenario: "Het privacybeleid verbiedt het uploaden van zakelijke afschriften met salarissen naar externe webapps.",
        outcome: "Gebruikt de lokale offline modus en exporteert gecontroleerde Excel-werkpapieren voor de jaarrekening.",
        takeaway: "Volledig AVG-proof zonder extra leveranciersrisico.",
      },
      {
        role: "ZZP'er & e-commerce ondernemer",
        badge: "Kwartaal-btw",
        scenario: "Wil zakelijke uitgaven van ING en Revolut snel samenbrengen in Excel voor de kwartaalaangifte.",
        outcome: "Downloadt schone Excel- en CSV-tabellen met echte getallen in enkele seconden.",
        takeaway: "Direct overzicht zonder foutgevoelige knip-en-plakacties.",
      },
    ],
    pricingHeading: "Eenmalige creditpakketten — geen maandelijks abonnement",
    pricingSub:
      "Download de eerste 15 transactieregels direct gratis om de import in Exact Online of Excel te testen. Koop alleen een eenmalig pakket wanneer je volledige jaaroverzichten verwerkt.",
    pricingCtaPrefix: "Kies",
    pricingUnitLabel: "eenmalig · pagina's",
    faqHeading: "Veelgestelde vragen — Bankafschrift PDF naar MT940 & Excel",
    faqs: [
      {
        q: "Worden mijn ING-, Rabobank- of ABN AMRO-PDF's naar een server geüpload?",
        a: "Nee. In de Klassieke Offline Modus worden 0 bytes verstuurd; alle PDF-extractie en MT940/Excel-opbouw gebeurt lokaal in je browser.",
      },
      {
        q: "Werkt het MT940-bestand direct in Exact Online en Twinfield?",
        a: "Ja. LocalBankPDF schrijft standaard SWIFT MT940 (.sta) met :20:, :25:, :60F:, :61:, :86: en :62F: records zodat Nederlandse boekhoudpakketten de regels direct kunnen inlezen.",
      },
      {
        q: "Hoe gaat de converter om met Nederlandse komma-decimalen?",
        a: "Bedragen zoals 1.234,56 EUR worden automatisch herkend en als echte getallen weggeschreven in Excel (.xlsx) en volgens standaardnotatie in MT940.",
      },
      {
        q: "Wat als er een regel ontbreekt in een afschrift van meerdere pagina's?",
        a: "De automatische saldocontrole rekent per regel mee van beginsaldo tot eindsaldo en licht elke afwijking direct op vóór export.",
      },
      {
        q: "Zit ik vast aan een maandelijks abonnement?",
        a: "Nee. Je test 15 regels gratis en koopt indien gewenst een eenmalig pakket paginacredits dat nooit verloopt.",
      },
      {
        q: "Moet ik de originele PDF-bankafschriften nog bewaren?",
        a: "Ja. Voor de Nederlandse fiscale bewaarplicht (7 jaar onder Art. 52 AWR) bewaar je altijd de originele bankafschriften naast je geëxporteerde importbestanden.",
      },
    ],
    noticeHeading: "Melding lokale privacy & boekhoudcontrole",
    noticeBody:
      "LocalBankPDF verwerkt PDF-bankafschriften in de offline modus uitsluitend lokaal in je browsergeheugen. Controleer begin- en eindsaldo altijd tegen het officiële bankafschrift vóór definitieve boeking.",
    privacyLinkLabel: "Privacybeleid",
    termsLinkLabel: "Gebruiksvoorwaarden",
    relatedHeading: "Overige Europese & Noordse bankconverters",
    relatedGlobalHeading: "Specifieke bank- en boekhoudconverters",
  },

  // 5: IT — Archetype 0
  {
    locale: "it",
    htmlLang: "it",
    slug: "estratto-conto-pdf-in-excel",
    countryName: "Italy",
    nativeCountryName: "Italia",
    currency: "EUR",
    region: "eu",
    defaultFormat: "xlsx",
    layoutVariant: 0,
    shortFooterLabel: "IT · Estratto Conto → Excel",
    banksHighlight: "Intesa Sanpaolo, UniCredit, Banco BPM, Fineco",
    formatsHighlight: "Excel (.xlsx) · Prima Nota CSV · MT940 (.sta)",
    title: "Convertire Estratto Conto PDF in Excel e Prima Nota in locale (Intesa, UniCredit) | LocalBankPDF",
    metaDescription:
      "Converti estratti conto PDF di Intesa Sanpaolo, UniCredit e Fineco in Excel (.xlsx), CSV per Prima Nota e MT940 al 100% localmente nel browser senza upload. Conforme GDPR con quadratura automatica.",
    eyebrow: "Italia · EUR · 0 byte caricati · GDPR & Art. 2220 c.c.",
    h1: "Convertire estratto conto PDF in Excel (.xlsx) e Prima Nota — in locale",
    lead:
      "Estrai i movimenti di Intesa Sanpaolo, UniCredit, Banco BPM e Fineco direttamente nella memoria del browser. Verifichiamo saldo iniziale, dare, avere e saldo finale con scostamento 0,00 EUR.",
    breadcrumbs: {
      home: "Home",
      localeLabel: "Italiano",
      current: "Estratto Conto PDF → Excel",
    },
    trustBadges: [
      "0 byte caricati sul server (GDPR)",
      "Excel (.xlsx), CSV Prima Nota & MT940",
      "Quadratura matematica saldo (Δ 0,00)",
      "Pronto per TeamSystem, Zucchetti & Fatture in Cloud",
    ],
    sampleLabel: "Intesa Sanpaolo Imprese (IT · EUR)",
    sampleText: `Intesa Sanpaolo Estratto Conto Ordinario 2026/11
IBAN: IT60 X054 2811 1010 0000 0123 456   Valuta: EUR
Saldo Iniziale al 31/10/2026: 16.920,40 EUR
03/11/2026  BONIFICO SEPA STUDIO MILANO FATT-309           +6.100,00   23.020,40
06/11/2026  ADDEBITO DELEGA F24 AGENZIA ENTRATE            -2.340,80   20.679,60
10/11/2026  BONIFICO CANONE UFFICIO TORINO NOV             -1.450,00   19.229,60
14/11/2026  ADDEBITO SDD AWS EMEA CLOUD SERVIZI              -284,60   18.945,00
19/11/2026  BONIFICO SEPA CLIENTE VERONA SRL               +3.660,00   22.605,00
24/11/2026  ADDEBITO SDD TIM BUSINESS FIBRA                  -195,20   22.409,80
28/11/2026  CANONE MENSILE CONTO IMPRESA                      -24,50   22.385,30
Saldo Finale al 30/11/2026: 22.385,30 EUR`,
    reconciliationNoteLabel: "Nota di quadratura:",
    reconciliationNote:
      "Controlla Saldo Iniziale + Avere − Dare = Saldo Finale su ogni movimento di Intesa Sanpaolo e UniCredit prima dell'importazione in Prima Nota o Excel.",
    ogImage: "/og/eu/it-estratto-conto-pdf-in-excel.png",
    visuals: [
      {
        src: "/img-eu/it-estratto-conto-pdf-in-excel/ledger.webp",
        title: "Estrazione movimenti Intesa Sanpaolo & UniCredit",
        caption: "Date GG/MM/AAAA, causali bonifici/F24/SDD su più righe, importi in EUR con virgola e saldo quadrato.",
        alt: "Tabella movimenti bancari italiani estratta localmente da estratto conto PDF",
      },
      {
        src: "/img-eu/it-estratto-conto-pdf-in-excel/reconcile.webp",
        title: "Elaborazione locale GDPR senza caricamento su server",
        caption: "IBAN, pagamenti F24 e stipendi restano esclusivamente nella RAM del tuo browser.",
        alt: "Elaborazione locale GDPR zero upload con quadratura automatica del saldo",
      },
      {
        src: "/img-eu/it-estratto-conto-pdf-in-excel/export.webp",
        title: "Excel (.xlsx), CSV UTF-8 BOM per Prima Nota & MT940",
        caption: "Colonne numeriche pulite per TeamSystem, Zucchetti, Passepartout, Fatture in Cloud e riconciliazione bancaria.",
        alt: "Esportazione Excel xlsx, CSV Prima Nota e MT940 per studi commercialisti italiani",
      },
    ],
    whyHeading: "Perché studi commercialisti e PMI italiane convertono gli estratti conto in locale",
    whyLead:
      "Caricare estratti conto aziendali con IBAN, deleghe F24 e pagamenti stipendi su siti cloud espone lo studio a rischi GDPR inutili. LocalBankPDF elabora il PDF interamente nel tuo browser.",
    whyParagraphs: [
      "Quando un cliente consegna lo storico trimestrale in PDF di Intesa Sanpaolo, UniCredit o Banco BPM, il copia-incolla manuale in Excel rovina i decimali italiani (1.234,56 EUR) e spezza le causali bancarie. Il nostro motore pdfjs-dist legge le coordinate del testo in locale e controlla la quadratura di ogni riga.",
      "In Modalità Classica Offline vengono inviati esattamente 0 byte in rete. Se desideri suggerimenti di classificazione, la Modalità IA maschera prima IBAN e codici conto localmente.",
    ],
    specTitle: "Specifiche Italia & Prima Nota",
    specMetrics: [
      { label: "Banche principali", value: "Intesa Sanpaolo, UniCredit, BPM, Fineco" },
      { label: "Valuta e date", value: "1.234,56 EUR · GG/MM/AAAA" },
      { label: "Esportazione", value: "Excel (.xlsx) · CSV BOM · MT940" },
      { label: "Privacy", value: "0 byte caricati · Conforme GDPR" },
    ],
    visualsHeading: "Anteprima visiva: dall'estratto conto PDF alla Prima Nota quadrata",
    visualsIntro:
      "Scopri come LocalBankPDF verifica i movimenti bancari italiani al centesimo ed esporta fogli Excel e tracciati contabili pronti all'uso.",
    stepsHeading: "Come convertire un estratto conto PDF in Excel in 3 passaggi",
    steps: [
      {
        num: "01",
        title: "Trascina il PDF di Intesa Sanpaolo, UniCredit o Fineco",
        detail: "Seleziona uno o più estratti conto locali. L'estrazione avviene immediatamente nella memoria del browser senza inviare alcun file.",
      },
      {
        num: "02",
        title: "Verifica il bollino verde di quadratura (Δ 0,00 EUR)",
        detail: "Il motore confronta Saldo Iniziale + Avere − Dare con il Saldo Finale stampato e segnala eventuali righe anomale.",
      },
      {
        num: "03",
        title: "Scarica Excel (.xlsx), CSV Prima Nota o SWIFT MT940",
        detail: "Esporta gratis le prime 15 righe per verificare il tracciato nel tuo gestionale, poi sblocca l'intero anno con pacchetti crediti una tantum.",
      },
    ],
    compliance: {
      jurisdiction: "Italia (IT)",
      statuteBadge: "GDPR (Reg. UE 2016/679) · Art. 2220 c.c. (10 anni)",
      heading: "Privacy GDPR, conservazione decennale (Art. 2220 c.c.) e Prima Nota",
      summary:
        "Commercialisti e uffici amministrativi in Italia devono tutelare i dati bancari dei clienti secondo il GDPR e il Codice Privacy, garantendo al contempo la conservazione civilistica e fiscale delle scritture.",
      rules: [
        {
          code: "GDPR Art. 32",
          title: "Zero trasferimento a server esterni",
          detail: "In Modalità Offline i file PDF restano confinati nel browser: nessun fornitore cloud accede ai movimenti bancari dei clienti.",
        },
        {
          code: "Art. 2220 c.c.",
          title: "Conservazione decennale degli estratti originali",
          detail: "Il file Excel o CSV velocizza la Prima Nota; archivia sempre gli estratti conto PDF originali emessi dalla banca per 10 anni.",
        },
        {
          code: "Prima Nota",
          title: "Colonne pulite per gestionali italiani",
          detail: "Data, descrizione completa, dare, avere e saldo numerico pronti per TeamSystem, Zucchetti, Buffetti, Passepartout e Fatture in Cloud.",
        },
        {
          code: "Quadratura 0,00",
          title: "Controllo continuo del saldo progressivo",
          detail: "Riduce drasticamente gli errori di trascrizione prima della liquidazione IVA e della chiusura di bilancio.",
        },
      ],
      retentionLabel: "Obbligo legale di conservazione",
      retentionLaw: "10 anni ai fini civilistici (Art. 2220 Codice Civile) e fino alla definizione degli accertamenti fiscali (Art. 22 DPR 600/1973).",
      schemaLabel: "Formati contabili supportati",
      importSchema: "Excel (.xlsx) nativo, CSV UTF-8 BOM per Prima Nota, SWIFT MT940 (.sta) e OFX 2.2.",
      privacyLabel: "Architettura privacy",
      privacyPosture: "0 byte inviati in modalità offline; oscuramento locale degli IBAN prima di ogni eventuale suggerimento IA.",
    },
    capabilitiesHeading: "Cosa puoi estrarre e riconciliare dagli estratti conto italiani",
    capabilities: [
      "Legge localmente PDF digitali di Intesa Sanpaolo, UniCredit, Banco BPM, BPER, Fineco, Monte dei Paschi e Revolut.",
      "Riconosce automaticamente importi europei (1.234,56 EUR) e date GG/MM/AAAA senza alterare i decimali.",
      "Verifica matematicamente Saldo Iniziale + Avere − Dare = Saldo Finale su estratti multipagina.",
      "Esporta veri fogli Excel (.xlsx) e CSV UTF-8 BOM con lettere accentate italiane intatte.",
      "Supporta SWIFT MT940 (.sta), Xero, QuickBooks e OFX 2.2 per tesoreria e gruppi internazionali.",
      "Consente di lavorare 100% offline o con suggerimenti di categoria previa mascheratura locale degli IBAN.",
    ],
    scopeHeading: "Ambito coperto e limiti trasparenti",
    inScopeTitle: "Incluso in questo convertitore locale",
    inScope: [
      "Estrazione PDF al 100% nel browser con garanzia 0 byte caricati in Modalità Classica.",
      "Quadratura automatica riga per riga su ogni pagina dell'estratto conto.",
      "Esportazione diretta in Excel (.xlsx), CSV UTF-8 BOM, MT940 e OFX.",
      "Prime 15 righe gratis senza registrazione; pacchetti crediti una tantum senza scadenza.",
    ],
    outScopeTitle: "Quando serve un passaggio preliminare",
    outScope: [
      "Estratti cartacei scansionati come immagini o foto sfocate richiedono prima un software OCR.",
      "PDF protetti da password devono essere sbloccati localmente prima del caricamento.",
      "Le categorie suggerite non sostituiscono la verifica contabile e IVA del dottore commercialista.",
      "Non effettua collegamenti Open Banking CBI/PSD2 in tempo reale: è ottimizzato per PDF storici e chiusure.",
    ],
    personasHeading: "Chi usa LocalBankPDF in amministrazione e contabilità",
    scenarioLabel: "Scenario:",
    outcomeLabel: "Risultato:",
    takeawayLabel: "Vantaggio:",
    personas: [
      {
        role: "Addetto contabilità in studio commercialista",
        badge: "Prima Nota & Bilancio",
        scenario: "Riceve 4 estratti trimestrali PDF da Intesa Sanpaolo per una SRL che non ha esportato il tracciato CBI.",
        outcome: "Ottiene un file Excel quadrato al centesimo in pochi minuti e importa subito le scritture in Prima Nota.",
        takeaway: "Taglia ore di data-entry manuale sotto scadenza fiscale.",
      },
      {
        role: "Responsabile amministrativo PMI",
        badge: "Sicurezza GDPR",
        scenario: "Non può caricare estratti conto con stipendi e deleghe F24 su servizi web esterni per policy aziendale.",
        outcome: "Elabora i PDF in modalità offline locale direttamente dal browser aziendale.",
        takeaway: "Conformità GDPR immediata senza nuovi responsabili esterni del trattamento.",
      },
      {
        role: "Libero professionista / Partita IVA",
        badge: "Riconciliazione mensile",
        scenario: "Vuole raccogliere i movimenti di UniCredit e Fineco in un unico foglio Excel da inviare al commercialista.",
        outcome: "Esporta tabelle pulite e ordinate con saldi verificati in meno di due minuti.",
        takeaway: "Archivio bancario sempre ordinato e pronto per i controlli.",
      },
    ],
    pricingHeading: "Pacchetti crediti una tantum — nessun abbonamento",
    pricingSub:
      "Esporta gratis le prime 15 righe di qualsiasi estratto conto per verificare il risultato. Sblocca interi esercizi con crediti permanenti.",
    pricingCtaPrefix: "Scegli",
    pricingUnitLabel: "una tantum · pagine",
    faqHeading: "Domande frequenti — Estratto conto PDF in Excel",
    faqs: [
      {
        q: "I miei estratti conto Intesa Sanpaolo o UniCredit vengono caricati su un server?",
        a: "No. In Modalità Classica l'intera elaborazione avviene nella memoria del browser (0 byte inviati in rete).",
      },
      {
        q: "Posso importare il file Excel o CSV in TeamSystem, Zucchetti o Fatture in Cloud?",
        a: "Sì. Le colonne numeriche in Excel (.xlsx) e il formato CSV UTF-8 BOM sono progettati per facilitare il caricamento in Prima Nota e nei principali gestionali italiani.",
      },
      {
        q: "Come viene gestita la virgola decimale italiana (1.234,56)?",
        a: "Il parser rileva automaticamente la notazione europea e converte gli importi in valori numerici nativi Excel pronti per formule e somme.",
      },
      {
        q: "Come faccio a essere sicuro che non manchi una riga su un PDF lungo?",
        a: "La verifica automatica del saldo controlla ogni riga dal saldo iniziale al saldo finale e segnala subito in ambra qualsiasi scostamento.",
      },
      {
        q: "È previsto un rinnovo automatico mensile?",
        a: "No. Le prime 15 righe sono gratuite e i pacchetti di pagine sono acquisti una tantum senza scadenza.",
      },
      {
        q: "Devo comunque conservare l'estratto conto PDF originale?",
        a: "Sì. Ai sensi dell'Art. 2220 c.c., conserva sempre gli estratti conto originali della banca per 10 anni.",
      },
    ],
    noticeHeading: "Informativa su privacy locale e controllo contabile",
    noticeBody:
      "LocalBankPDF analizza i PDF bancari localmente nel browser in modalità offline. Verifica sempre saldi e totali rispetto all'estratto conto ufficiale della tua banca prima della registrazione definitiva.",
    privacyLinkLabel: "Informativa sulla privacy",
    termsLinkLabel: "Termini di servizio",
    relatedHeading: "Altri convertitori bancari europei e nordici",
    relatedGlobalHeading: "Convertitori per banca e formato contabile",
  },

  // 6: SV — Archetype 1
  {
    locale: "sv",
    htmlLang: "sv",
    slug: "kontoutdrag-pdf-till-excel",
    countryName: "Sweden",
    nativeCountryName: "Sverige",
    currency: "SEK",
    region: "eu",
    defaultFormat: "xlsx",
    layoutVariant: 1,
    shortFooterLabel: "SV · Kontoutdrag → Excel/Fortnox",
    banksHighlight: "Swedbank, SEB, Handelsbanken, Nordea",
    formatsHighlight: "Excel (.xlsx) · CSV UTF-8 BOM · Fortnox/SIE-stöd",
    title: "Konvertera kontoutdrag PDF till Excel & CSV lokalt (Swedbank, SEB, Handelsbanken) | LocalBankPDF",
    metaDescription:
      "Konvertera PDF-kontoutdrag från Swedbank, SEB och Handelsbanken till Excel (.xlsx) och CSV 100% lokalt i webbläsaren. GDPR-säkert, Bokföringslagen (7 år) och automatisk saldokontroll i SEK.",
    eyebrow: "Sverige · SEK · 0 byte uppladdade · GDPR & Bokföringslagen",
    h1: "Konvertera kontoutdrag PDF till Excel och CSV — 100% lokalt i webbläsaren",
    lead:
      "Extrahera kontotransaktioner från Swedbank, SEB, Handelsbanken och Nordea direkt i webbläsarens minne. Ingående balans, insättningar, uttag och utgående balans verifieras till 0,00 SEK differens.",
    breadcrumbs: {
      home: "Hem",
      localeLabel: "Svenska",
      current: "Kontoutdrag PDF → Excel",
    },
    trustBadges: [
      "0 byte uppladdade (GDPR Art. 32)",
      "Excel (.xlsx), CSV BOM & MT940",
      "Automatisk saldokontroll (Δ 0,00 SEK)",
      "Redo för Fortnox, Visma eEkonomi & Bokio",
    ],
    sampleLabel: "Swedbank Företag (SV · SEK)",
    sampleText: `Swedbank Foretag Kontoutdrag 2026-11
IBAN: SE45 8000 0810 5900 1234 5678   Valuta: SEK
Ingaende balans 2026-10-31: 148.200,00 SEK
2026-11-03  BG INBETALNING NORDIC STUDIO AB FAK-812        +62.500,00   210.700,00
2026-11-06  SKATTEVERKET MOMS OCH ARBETSGIVARAVGIFT        -24.800,00   185.900,00
2026-11-10  BG BETALNING KONTORSHYRA STOCKHOLM NOV         -18.450,50   167.449,50
2026-11-14  KORTKOP AWS EMEA CLOUD HOSTING                  -3.290,00   164.159,50
2026-11-19  BG INBETALNING GOTEBORG DESIGN AB              +41.250,00   205.409,50
2026-11-25  LONUTBETALNING PERSONAL NOVEMBER               -14.600,00   190.809,50
2026-11-29  BANKAVGIFT FORETAGSPAKET SWEDBANK                 -150,00   190.659,50
Utgaende balans 2026-11-30: 190.659,50 SEK`,
    reconciliationNoteLabel: "Avstämningsnotering:",
    reconciliationNote:
      "Kontrollerar Ingående balans + Insättningar − Uttag = Utgående balans rad för rad för Swedbank, SEB och Handelsbanken före bokföring i Fortnox eller Visma.",
    ogImage: "/og/eu/sv-kontoutdrag-pdf-till-excel.png",
    visuals: [
      {
        src: "/img-eu/sv-kontoutdrag-pdf-till-excel/ledger.webp",
        title: "Strukturerade transaktioner från Swedbank, SEB & Handelsbanken",
        caption: "ISO-datum ÅÅÅÅ-MM-DD, Bankgiro- och Swish-texter, belopp i SEK samt avstämt utgående saldo.",
        alt: "Svenskt kontoutdrag i SEK konverterat lokalt till strukturerad Excel-tabell",
      },
      {
        src: "/img-eu/sv-kontoutdrag-pdf-till-excel/reconcile.webp",
        title: "Lokal GDPR-miljö utan molnuppladdning",
        caption: "Känsliga löner, Skatteverket-inbetalningar och kontonummer stannar 100% i din lokala webbläsare.",
        alt: "GDPR-säker lokal PDF-tolkning med automatisk saldokontroll för svenska banker",
      },
      {
        src: "/img-eu/sv-kontoutdrag-pdf-till-excel/export.webp",
        title: "Excel (.xlsx), UTF-8 BOM CSV & MT940 för Fortnox & Visma",
        caption: "Riktiga numeriska kolumner och felfria svenska tecken (å, ä, ö) redo för bankavstämning och SIE-arbetsflöden.",
        alt: "Export till Excel xlsx, CSV UTF-8 BOM och MT940 för svensk redovisning i Fortnox och Visma",
      },
    ],
    whyHeading: "Därför konverterar svenska redovisningsbyråer kontoutdrag lokalt i webbläsaren",
    whyLead:
      "Att ladda upp företags kontoutdrag med personnummer, löneutbetalningar och kundreferenser till externa molntjänster skapar onödig GDPR-exponering. LocalBankPDF kör hela PDF-tolkningen lokalt.",
    whyParagraphs: [
      "När äldre kontoutdrag från Swedbank, SEB eller Handelsbanken bara finns sparade som PDF-filer förstör klipp-och-klistra ofta svenska kommadecimaler och flerradiga Bankgiro-referenser. Vår lokala pdfjs-dist-motor läser PDF-koordinaterna exakt och verifierar varje radsaldo.",
      "I Klassiskt Offline-läge skickas 0 byte över nätverket. Om du vill ha hjälp att gruppera kostnader finns även AI-läge där IBAN och kontonummer maskeras lokalt först.",
    ],
    specTitle: "Sverige-specifikation (SEK) & Bokföring",
    specMetrics: [
      { label: "Svenska banker", value: "Swedbank, SEB, Handelsbanken, Nordea" },
      { label: "Valuta & Datum", value: "148.200,00 SEK · ÅÅÅÅ-MM-DD" },
      { label: "Exportformat", value: "Excel (.xlsx) · CSV BOM · MT940" },
      { label: "Sekretess", value: "0 byte uppladdade · GDPR-säkert" },
    ],
    visualsHeading: "Visuell genomgång: från PDF-kontoutdrag till avstämd Excel-fil",
    visualsIntro:
      "Se hur LocalBankPDF stämmer av svenska banktransaktioner på öret och skapar rena underlag för Fortnox, Visma och Bokio.",
    stepsHeading: "Så konverterar du kontoutdrag PDF till Excel i 3 steg",
    steps: [
      {
        num: "01",
        title: "Släpp ditt PDF-kontoutdrag från Swedbank, SEB eller Handelsbanken",
        detail: "Välj en eller flera lokala PDF-filer. Webbläsarmotorn extraherar alla rader direkt i RAM-minnet utan serveruppladdning.",
      },
      {
        num: "02",
        title: "Granska saldokontrollen (Δ 0,00 SEK)",
        detail: "Verifiera att Ingående balans + Insättningar − Uttag stämmer exakt med Utgående balans på kontoutdraget.",
      },
      {
        num: "03",
        title: "Ladda ner Excel (.xlsx), CSV UTF-8 BOM eller MT940",
        detail: "Testa de första 15 raderna gratis direkt i ditt ekonomisystem och lås upp hela räkenskapsåret med engångskrediter.",
      },
    ],
    compliance: {
      jurisdiction: "Sverige (SE)",
      statuteBadge: "GDPR · Bokföringslagen (BFL 7 kap. 7 år) · BAS",
      heading: "GDPR-sekretess, Bokföringslagen (7 år) & underlag för Fortnox/SIE",
      summary:
        "Svenska aktiebolag, enskilda firmor och redovisningskonsulter omfattas av både GDPR och Bokföringslagen (1999:1078) med krav på ordnad räkenskapsinformation och spårbara bankavstämningar.",
      rules: [
        {
          code: "GDPR Art. 32",
          title: "Ingen molnöverföring av kunders kontoutdrag",
          detail: "I Klassiskt läge bearbetas alla PDF-filer lokalt i webbläsaren — 0 byte skickas till extern server.",
        },
        {
          code: "BFL 7 kap.",
          title: "7 års arkivering av ursprungligt kontoutdrag",
          detail: "Exporterade Excel- och CSV-filer underlättar avstämning; spara alltid original-PDF:en från banken i 7 år efter räkenskapsårets utgång.",
        },
        {
          code: "Fortnox / Visma",
          title: "Rena tabeller för import och BAS-avstämning",
          detail: "Datum, text, belopp och balans i riktiga numeriska kolumner som enkelt matchas mot BAS-kontoplan och SIE-importflöden.",
        },
        {
          code: "UTF-8 BOM",
          title: "Korrekta å, ä och ö i svensk Excel",
          detail: "Alla CSV- och Excel-exporter bevarar svenska tecken utan teckenkodningsfel.",
        },
      ],
      retentionLabel: "Lagstadgad arkiveringstid",
      retentionLaw: "7 år efter utgången av det kalenderår då räkenskapsåret avslutades enligt 7 kap. 2 § Bokföringslagen (BFL).",
      schemaLabel: "Exportformat för svensk bokföring",
      importSchema: "Excel (.xlsx), UTF-8 BOM CSV (Fortnox / Visma eEkonomi / Bokio-vänlig), SWIFT MT940 (.sta) och OFX 2.2.",
      privacyLabel: "Dataskyddslösning",
      privacyPosture: "100% lokal bearbetning i webbläsaren (0 byte uppladdade); lokal maskering av kontonummer i valfritt AI-läge.",
    },
    capabilitiesHeading: "Detta kan du extrahera och stämma av för svenska banker",
    capabilities: [
      "Tolkar digitala PDF-kontoutdrag från Swedbank, SEB, Handelsbanken, Nordea, Länsförsäkringar och Skandia lokalt.",
      "Hanterar SEK-belopp med kommadecimaler och svenska datumformat ÅÅÅÅ-MM-DD automatiskt.",
      "Kontrollerar Ingående balans + Insättningar − Uttag = Utgående balans på varje sida.",
      "Skapar äkta Excel-arbetsböcker (.xlsx) och UTF-8 BOM CSV med korrekta å, ä och ö.",
      "Stöder även SWIFT MT940 (.sta) och OFX 2.2 för ERP- och ekonomisystem.",
      "Valbart 100% offline-läge eller lokal maskering av kontonummer vid AI-kategorisering.",
    ],
    scopeHeading: "Vad som ingår och tydliga avgränsningar",
    inScopeTitle: "Ingår i detta svenska verktyg",
    inScope: [
      "100% lokal PDF-extraktion i webbläsaren med 0 byte uppladdade i offline-läge.",
      "Automatisk rad-för-rad-kontroll av löpande balans i SEK eller EUR.",
      "Direktexport till Excel (.xlsx), CSV UTF-8 BOM, MT940 och OFX.",
      "Första 15 raderna gratis direkt; engångspaket med sidkrediter som aldrig går ut.",
    ],
    outScopeTitle: "När ett förberedande steg behövs",
    outScope: [
      "Inskannade pappersutdrag utan textlager kräver först OCR-behandling.",
      "Lösenordsskyddade PDF-filer måste låsas upp lokalt innan de släpps i verktyget.",
      "Kategoriförslag ersätter inte redovisningskonsultens slutliga moms- och BAS-granskning.",
      "Skapar Excel/CSV/MT940-underlag för avstämning — genererar inte kompletta SIE4-bokföringsfiler utan befintlig kontoplan.",
    ],
    personasHeading: "Vem sparar tid varje månad med LocalBankPDF i Sverige",
    scenarioLabel: "Situation:",
    outcomeLabel: "Resultat:",
    takeawayLabel: "Vinst:",
    personas: [
      {
        role: "Redovisningskonsult på byrå",
        badge: "Bokslut & Fortnox",
        scenario: "Tar över ett aktiebolag där kunden saknar bankkoppling och bara har 12 månaders PDF-utdrag från Swedbank.",
        outcome: "Konverterar hela året lokalt med 0,00 SEK saldodifferens och stämmer av konto 1930 på några minuter.",
        takeaway: "Eliminerar timmar av manuell stansning inför årsbokslutet.",
      },
      {
        role: "Ekonomichef / Controller",
        badge: "GDPR-efterlevnad",
        scenario: "Företagets säkerhetspolicy förbjuder uppladdning av löne- och bankunderlag till externa webbtjänster.",
        outcome: "Använder Klassiskt Offline-läge och levererar färdiga Excel-avstämningar till revisorn.",
        takeaway: "Full regelefterlevnad utan personuppgiftsbiträdesavtal.",
      },
      {
        role: "Egenföretagare & konsult (AB / EF)",
        badge: "Momsavstämning",
        scenario: "Vill samla transaktioner från SEB och företagskort i en ren Excel-fil inför kvartalsmomsen.",
        outcome: "Exporterar korrekta tal och fullständiga Bankgiro-texter på under en minut.",
        takeaway: "Snabbare överblick och färre fel i bokföringen.",
      },
    ],
    pricingHeading: "Engångspaket med sidkrediter — inga prenumerationer",
    pricingSub:
      "Ladda ner de första 15 raderna gratis för att testa importen i Excel eller Fortnox. Lås upp obegränsade rader med engångskrediter utan utgångsdatum.",
    pricingCtaPrefix: "Välj",
    pricingUnitLabel: "engångsköp · sidor",
    faqHeading: "Vanliga frågor — Kontoutdrag PDF till Excel",
    faqs: [
      {
        q: "Laddas mina kontoutdrag från Swedbank, SEB eller Handelsbanken upp till någon server?",
        a: "Nej. I Klassiskt Offline-läge sker all PDF-avläsning lokalt i din webbläsare med 0 byte överförda till servern.",
      },
      {
        q: "Fungerar svenska tecken (å, ä, ö) korrekt i Excel och CSV?",
        a: "Ja. Vi genererar äkta .xlsx-filer och CSV med UTF-8 BOM så att å, ä och ö alltid visas korrekt i svensk Microsoft Excel och Fortnox.",
      },
      {
        q: "Hur vet jag att ingen transaktion saknas från ett flersidigt kontoutdrag?",
        a: "Vår saldomotor räknar fram förväntat saldo rad för rad från ingående till utgående balans och flaggar direkt om något belopp avviker.",
      },
      {
        q: "Kan jag exportera till både Excel och MT940?",
        a: "Ja, du kan växla mellan Excel (.xlsx), CSV UTF-8 BOM, SWIFT MT940 (.sta) och OFX 2.2 med ett klick.",
      },
      {
        q: "Krävs det abonnemang eller månadsavgift?",
        a: "Nej. De första 15 raderna är alltid gratis och större sidpaket köps som engångsbetalning utan bindningstid.",
      },
      {
        q: "Måste jag spara original-PDF:en från banken?",
        a: "Ja, enligt Bokföringslagen (7 kap.) ska ursprunglig räkenskapsinformation sparas i 7 år efter räkenskapsårets slut.",
      },
    ],
    noticeHeading: "Information om lokal sekretess och bokföringskontroll",
    noticeBody:
      "LocalBankPDF tolkar dina PDF-kontoutdrag lokalt i webbläsarens minne i offline-läge. Kontrollera alltid slutsaldon mot bankens originalhandling innan du lämnar moms- eller inkomstdeklaration.",
    privacyLinkLabel: "Integritetspolicy",
    termsLinkLabel: "Användarvillkor",
    relatedHeading: "Fler europeiska & nordiska bankkonverterare",
    relatedGlobalHeading: "Specialiserade bank- och formatkonverterare",
  },

  // 7: NB — Archetype 2
  {
    locale: "nb",
    htmlLang: "nb",
    slug: "kontoutskrift-pdf-til-excel",
    countryName: "Norway",
    nativeCountryName: "Norge",
    currency: "NOK",
    region: "eu",
    defaultFormat: "xlsx",
    layoutVariant: 2,
    shortFooterLabel: "NB · Kontoutskrift → Excel/NOK",
    banksHighlight: "DNB, Nordea, SpareBank 1, Handelsbanken",
    formatsHighlight: "Excel (.xlsx) · CSV UTF-8 BOM · Tripletex/Fiken",
    title: "Konverter kontoutskrift PDF til Excel & CSV lokalt (DNB, Nordea) | LocalBankPDF",
    metaDescription:
      "Konverter bankkontoutskrifter i PDF fra DNB, Nordea og SpareBank 1 til Excel (.xlsx) og CSV 100% lokalt i nettleseren. GDPR-trygt, Bokføringsloven (5 år) og automatisk saldokontroll i NOK.",
    eyebrow: "Norge · NOK · 0 byte lastet opp · GDPR & Bokføringsloven",
    h1: "Konverter kontoutskrift PDF til Excel og CSV — 100% lokalt i nettleseren",
    lead:
      "Trekk ut banktransaksjoner fra DNB, Nordea, SpareBank 1 og Sbanken direkte i nettleserminnet. Inngående saldo, inn, ut og utgående saldo avstemmes automatisk til 0,00 NOK avvik.",
    breadcrumbs: {
      home: "Hjem",
      localeLabel: "Norsk Bokmål",
      current: "Kontoutskrift PDF → Excel",
    },
    trustBadges: [
      "0 byte lastet opp (GDPR Art. 32)",
      "Excel (.xlsx), CSV BOM & MT940",
      "Automatisk saldokontroll (Δ 0,00 NOK)",
      "Klar for Tripletex, Fiken & PowerOffice",
    ],
    sampleLabel: "DNB Bedrift (NB · NOK)",
    sampleText: `DNB Bank ASA Bedrift Kontoutskrift 2026/11
IBAN: NO93 8601 1117 947   Valuta: NOK
Inngaaende saldo 31.10.2026: 164.500,00 NOK
03.11.2026  INNBETALING FJORD STUDIO AS FAKTURA-501        +58.750,00   223.250,00
06.11.2026  SKATTEETATEN MVA OG ARBEIDSGIVERAVGIFT         -28.400,00   194.850,00
10.11.2026  AVTALEGIRO KONTORLEIE OSLO NOVEMBER            -16.920,50   177.929,50
14.11.2026  KORTBETALING AWS EMEA CLOUD HOSTING             -4.150,00   173.779,50
19.11.2026  INNBETALING BERGEN MARITIM AS                  +37.500,00   211.279,50
25.11.2026  LONNSUTBETALING ANSATTE NOVEMBER               -12.800,00   198.479,50
29.11.2026  GEBYR BEDRIFTSKONTO DNB                           -175,00   198.304,50
Utgaaende saldo 30.11.2026: 198.304,50 NOK`,
    reconciliationNoteLabel: "Avstemmingsmerknad:",
    reconciliationNote:
      "Kontrollerer Inngående saldo + Inn − Ut = Utgående saldo linje for linje for DNB, Nordea og SpareBank 1 før bankavstemming i Tripletex, Fiken eller PowerOffice.",
    ogImage: "/og/eu/nb-kontoutskrift-pdf-til-excel.png",
    visuals: [
      {
        src: "/img-eu/nb-kontoutskrift-pdf-til-excel/ledger.webp",
        title: "Strukturert transaksjonsliste fra DNB og Nordea (NOK)",
        caption: "DD.MM.ÅÅÅÅ-datoer, KID- og AvtaleGiro-tekster, beløp i NOK med komma og avstemt løpende saldo.",
        alt: "Norsk bankkontoutskrift i NOK konvertert lokalt til Excel-tabell",
      },
      {
        src: "/img-eu/nb-kontoutskrift-pdf-til-excel/reconcile.webp",
        title: "Lokal GDPR-behandling uten skyopplasting",
        caption: "Lønnsutbetalinger, Skatteetaten-betalinger og kundenavn forblir 100% lokalt på din maskin.",
        alt: "GDPR-trygg lokal PDF-behandling uten opplasting med automatisk saldokontroll",
      },
      {
        src: "/img-eu/nb-kontoutskrift-pdf-til-excel/export.webp",
        title: "Excel (.xlsx), UTF-8 BOM CSV & MT940 for Tripletex & Fiken",
        caption: "Rene tallkolonner og feilfrie norske bokstaver (æ, ø, å) klare for regnskapsimport.",
        alt: "Eksport til Excel xlsx, CSV UTF-8 BOM og MT940 for Tripletex og Fiken",
      },
    ],
    whyHeading: "Hvorfor norske regnskapsførere og AS-er konverterer kontoutskrifter lokalt",
    whyLead:
      "Å laste opp bedriftens kontoutskrifter med lønn, KID-referanser og kundenavn til ukjente nettjenester medfører unødvendig GDPR-risiko. LocalBankPDF gjør hele jobben lokalt i nettleseren.",
    whyParagraphs: [
      "Når bankintegrasjonen har manglet en periode eller en ny kunde kun har PDF-kontoutskrifter fra DNB, Nordea eller SpareBank 1, gir manuell kopiering til Excel ofte ødelagte desimaler og splittede tekstlinjer. Vår lokale pdfjs-dist-motor leser eksakte PDF-koordinater og avstemmer hver eneste saldo.",
      "I Klassisk Offline-modus sendes 0 byte ut på nettet. Ønsker du forslag til kontering, skjuler lokal personvernmaskering først kontonumre og IBAN-er.",
    ],
    specTitle: "Norge-spesifikasjon (NOK) & Bankavstemming",
    specMetrics: [
      { label: "Norske banker", value: "DNB, Nordea, SpareBank 1, Handelsbanken" },
      { label: "Valuta og dato", value: "164.500,00 NOK · DD.MM.ÅÅÅÅ" },
      { label: "Eksportformater", value: "Excel (.xlsx) · CSV BOM · MT940" },
      { label: "Personvern", value: "0 byte lastet opp · GDPR-trygt" },
    ],
    visualsHeading: "Visuell gjennomgang: fra PDF-kontoutskrift til avstemt Excel-fil",
    visualsIntro:
      "Se hvordan LocalBankPDF verifiserer norske banklinjer på øret og gjør dataene klare for Tripletex, Fiken, PowerOffice og 24SevenOffice.",
    stepsHeading: "Slik konverterer du kontoutskrift PDF til Excel i 3 steg",
    steps: [
      {
        num: "01",
        title: "Slipp PDF-kontoutskriften fra DNB eller Nordea lokalt",
        detail: "Velg én eller flere lokale PDF-filer. Nettlesermotoren henter ut alle linjer direkte i lokalt minne uten serveropplasting.",
      },
      {
        num: "02",
        title: "Bekreft grønn saldokontroll (Δ 0,00 NOK)",
        detail: "Sjekk at Inngående saldo + Inn − Ut stemmer eksakt mot Utgående saldo på bankutskriften.",
      },
      {
        num: "03",
        title: "Last ned Excel (.xlsx), CSV UTF-8 BOM eller SWIFT MT940",
        detail: "Eksporter de første 15 linjene gratis med en gang for å verifisere kolonnene i regnskapssystemet ditt.",
      },
    ],
    compliance: {
      jurisdiction: "Norge (NO)",
      statuteBadge: "GDPR · Bokføringsloven (§ 13, 5 år) · SAF-T-støtte",
      heading: "GDPR-sikkerhet, Bokføringsloven (5 år) & bankavstemming i Norge",
      summary:
        "Norske regnskapspliktige virksomheter må ivareta både GDPR/personopplysningsloven og kravene i Bokføringsloven til sporbar dokumentasjon og løpende bankavstemming.",
      rules: [
        {
          code: "GDPR Art. 32",
          title: "Ingen skyopplasting av konfidensielle bankbilag",
          detail: "I Klassisk Offline-modus forlater 0 byte datamaskinen din — ingen ekstern databehandler får innsyn i kontoutskriftene.",
        },
        {
          code: "Bfl. § 13",
          title: "5 års oppbevaringsplikt for originaldokumentasjon",
          detail: "Excel- og CSV-eksport forenkler føring og avstemming; oppbevar alltid de originale bank-PDF-ene i minst 5 år etter regnskapsårets slutt.",
        },
        {
          code: "Tripletex / Fiken",
          title: "Ryddige tallkolonner klare for bankavstemming",
          detail: "Dato, forklaring, inn, ut og saldo eksporteres i rene kolonner for rask opplasting og kontroll i norske regnskapsprogrammer.",
        },
        {
          code: "UTF-8 BOM",
          title: "Korrekte æ, ø og å i norsk Excel",
          detail: "Ingen ødelagte spesialtegn når du åpner CSV eller .xlsx i norsk Microsoft Excel.",
        },
      ],
      retentionLabel: "Lovpålagt oppbevaringstid",
      retentionLaw: "5 år etter regnskapsårets slutt for primærdokumentasjon og bankkontoutskrifter etter Bokføringsloven § 13.",
      schemaLabel: "Støttede eksportformater",
      importSchema: "Excel (.xlsx), UTF-8 BOM CSV (Tripletex / Fiken / PowerOffice-vennlig), SWIFT MT940 (.sta) og OFX 2.2.",
      privacyLabel: "Personvernarkitektur",
      privacyPosture: "100% lokal kjøring i nettleseren (0 byte lastet opp); lokal sladding av kontonumre ved valgfri AI-kategorisering.",
    },
    capabilitiesHeading: "Dette får du ut av norske kontoutskrifter i PDF",
    capabilities: [
      "Leser digitale PDF-kontoutskrifter fra DNB, Nordea, SpareBank 1, Handelsbanken, Sbanken og Folio lokalt.",
      "Gjenkjenner NOK-beløp med komma-desimaler og norske datoer DD.MM.ÅÅÅÅ automatisk.",
      "Kontrollerer Inngående saldo + Inn − Ut = Utgående saldo over flere sider og markerer avvik.",
      "Eksporterer ekte Excel-arbeidsbøker (.xlsx) og UTF-8 BOM CSV med feilfri æ, ø og å.",
      "Tilbyr også SWIFT MT940 (.sta) og OFX 2.2 for økonomisystemer og konsernregnskap.",
      "Velg mellom 100% offline-modus eller AI-forslag med lokal maskering av kontonumre.",
    ],
    scopeHeading: "Hva som inngår og ærlige avgrensninger",
    inScopeTitle: "Inkludert i denne norske konvertereren",
    inScope: [
      "100% lokal PDF-uttrekking i nettleseren med 0 byte opplasting i offline-modus.",
      "Automatisk matematisk avstemming av saldo linje for linje.",
      "Direkte eksport til Excel (.xlsx), CSV UTF-8 BOM, MT940 og OFX.",
      "De første 15 linjene gratis uten registrering; engangspakker som aldri utløper.",
    ],
    outScopeTitle: "Når du trenger et ekstra forsteg",
    outScope: [
      "Skannede papirbilag lagret som bilder uten tekstlag trenger OCR først.",
      "Passordbeskyttede PDF-filer må låses opp lokalt før de lastes inn.",
      "Kategoriforslag erstatter ikke autorisert regnskapsførers vurdering av MVA-koder.",
      "Erstatter ikke direkte AutoPay/PSD2-bankintegrasjon i sanntid, men løser historiske PDF-er og manglende perioder.",
    ],
    personasHeading: "Hvem sparer tid hver måned med LocalBankPDF i Norge",
    scenarioLabel: "Situasjon:",
    outcomeLabel: "Resultat:",
    takeawayLabel: "Gevinst:",
    personas: [
      {
        role: "Autorisert regnskapsfører",
        badge: "Bankavstemming Tripletex",
        scenario: "Får inn et nytt AS som kun har lastet ned månedlige DNB-kontoutskrifter som PDF siste året.",
        outcome: "Konverterer alle 12 månedene lokalt med 0,00 NOK avvik og avstemmer bankkonto 1920 på få minutter.",
        takeaway: "Slipper kjedelig manuell punsjing før årsoppgjøret.",
      },
      {
        role: "Økonomiansvarlig i SMB",
        badge: "GDPR & Internkontroll",
        scenario: "Bedriften tillater ikke at lønns- og leverandørbetalinger lastes opp i eksterne PDF-tjenester.",
        outcome: "Bruker offline-modusen lokalt og arkiverer verifiserte Excel-filer sammen med original-PDF.",
        takeaway: "Full sikkerhet uten behov for databehandleravtale.",
      },
      {
        role: "Gründer / Enkeltpersonforetak",
        badge: "Fiken & MVA-termin",
        scenario: "Trenger en ren Excel-oversikt over utgifter fra Nordea og bedriftskort før MVA-meldingen.",
        outcome: "Laster ned ferdige tabeller med riktige norske tegn og summer på sekunder.",
        takeaway: "Ryddig regnskap og færre feil ved terminoppgjør.",
      },
    ],
    pricingHeading: "Engangspakker med sidekreditter — ingen abonnement",
    pricingSub:
      "Test de første 15 linjene gratis i Tripletex, Fiken eller Excel. Kjøp engangskreditter uten utløpsdato når du konverterer større bunker.",
    pricingCtaPrefix: "Velg",
    pricingUnitLabel: "engangskjøp · sider",
    faqHeading: "Ofte stilte spørsmål — Kontoutskrift PDF til Excel",
    faqs: [
      {
        q: "Blir kontoutskriftene mine fra DNB eller Nordea lastet opp til en server?",
        a: "Nei. I Klassisk Offline-modus kjører all PDF-lesing og Excel-eksport lokalt i nettleseren din med 0 byte sendt over nettet.",
      },
      {
        q: "Viser Excel- og CSV-filene æ, ø og å riktig?",
        a: "Ja. Vi bruker ekte OOXML .xlsx og UTF-8 BOM CSV slik at norske tegn og desimaler åpnes feilfritt i Microsoft Excel.",
      },
      {
        q: "Hvordan oppdages manglende linjer på lange kontoutskrifter?",
        a: "Saldokontrollen regner ut forventet saldo for hver eneste rad fra inngående til utgående saldo og markerer eventuelle avvik tydelig.",
      },
      {
        q: "Kan jeg bruke eksporten med Tripletex, Fiken eller PowerOffice?",
        a: "Ja, du kan eksportere både ren CSV, Excel (.xlsx) og SWIFT MT940 (.sta) som passer direkte inn i arbeidsflyten for bankavstemming.",
      },
      {
        q: "Må jeg tegne et løpende abonnement?",
        a: "Nei. Første 15 rader er gratis, og betalte sidepakker er engangskjøp som aldri utløper.",
      },
      {
        q: "Må original-PDF-en fortsatt oppbevares etter Bokføringsloven?",
        a: "Ja. Etter Bokføringsloven § 13 skal original bankdokumentasjon oppbevares i minst 5 år etter regnskapsårets slutt.",
      },
    ],
    noticeHeading: "Merknad om lokalt personvern og avstemming",
    noticeBody:
      "LocalBankPDF behandler PDF-kontoutskrifter lokalt i nettleserminnet i offline-modus. Kontroller alltid sluttbeløp mot bankens offisielle kontoutskrift før endelig bokføring.",
    privacyLinkLabel: "Personvernerklæring",
    termsLinkLabel: "Bruksvilkår",
    relatedHeading: "Flere europeiske og nordiske bankkonverterere",
    relatedGlobalHeading: "Spesialiserte bank- og formatkonverterere",
  },

  // 8: DA — Archetype 3
  {
    locale: "da",
    htmlLang: "da",
    slug: "kontoudtog-pdf-til-excel",
    countryName: "Denmark",
    nativeCountryName: "Danmark",
    currency: "DKK",
    region: "eu",
    defaultFormat: "xlsx",
    layoutVariant: 3,
    shortFooterLabel: "DA · Kontoudtog → Excel/DKK",
    banksHighlight: "Danske Bank, Nordea, Jyske Bank, Sydbank",
    formatsHighlight: "Excel (.xlsx) · CSV UTF-8 BOM · e-conomic/Dinero",
    title: "Konvertér kontoudtog PDF til Excel & CSV lokalt (Danske Bank, Nordea) | LocalBankPDF",
    metaDescription:
      "Konvertér bankkontoudtog i PDF fra Danske Bank, Nordea og Jyske Bank til Excel (.xlsx) og CSV 100% lokalt i browseren. GDPR-sikker, Bogføringsloven (5 år) og automatisk saldokontrol i DKK.",
    eyebrow: "Danmark · DKK · 0 bytes uploadet · GDPR & Bogføringsloven",
    h1: "Konvertér kontoudtog PDF til Excel og CSV — 100% lokalt i browseren",
    lead:
      "Udtræk bankposteringer fra Danske Bank, Nordea, Jyske Bank og Sydbank direkte i din browsers hukommelse. Primo saldo, indbetalinger, udbetalinger og ultimo saldo kontrolleres automatisk til 0,00 DKK.",
    breadcrumbs: {
      home: "Forside",
      localeLabel: "Dansk",
      current: "Kontoudtog PDF → Excel",
    },
    trustBadges: [
      "0 bytes uploadet (GDPR Art. 32)",
      "Excel (.xlsx), CSV BOM & MT940",
      "Automatisk saldokontrol (Δ 0,00 DKK)",
      "Klar til e-conomic, Dinero & Billy",
    ],
    sampleLabel: "Danske Bank Erhverv (DA · DKK)",
    sampleText: `Danske Bank Erhverv Kontoudtog 2026/11
IBAN: DK50 0040 0440 1162 43   Valuta: DKK
Primo saldo pr. 31.10.2026: 112.400,00 DKK
03.11.2026  OVERFORSEL KOBENHAVN DESIGN APS FAK-209        +46.250,00   158.650,00
06.11.2026  SKATTESTYRELSEN MOMS OG A-SKAT                 -19.500,00   139.150,00
10.11.2026  BETALINGSSERVICE KONTORLEJE AARHUS NOV         -14.280,75   124.869,25
14.11.2026  DANKORT AWS EMEA CLOUD HOSTING                  -2.640,00   122.229,25
19.11.2026  OVERFORSEL ODENSE TEKNIK A/S                   +31.800,00   154.029,25
25.11.2026  LONOVERFORSEL MEDARBEJDERE NOV                  -9.450,00   144.579,25
29.11.2026  ERHVERVSPAKKE GEBYR DANSKE BANK                   -125,00   144.454,25
Ultimo saldo pr. 30.11.2026: 144.454,25 DKK`,
    reconciliationNoteLabel: "Afstemningsnote:",
    reconciliationNote:
      "Verificerer Primo saldo + Indbetalinger − Udbetalinger = Ultimo saldo postering for postering for Danske Bank, Nordea og Jyske Bank før import i e-conomic eller Dinero.",
    ogImage: "/og/eu/da-kontoudtog-pdf-til-excel.png",
    visuals: [
      {
        src: "/img-eu/da-kontoudtog-pdf-til-excel/ledger.webp",
        title: "Strukturerede posteringer fra Danske Bank & Nordea (DKK)",
        caption: "DD.MM.ÅÅÅÅ-datoer, Betalingsservice- og FIK-tekster, danske kommatal i DKK og afstemt ultimosaldo.",
        alt: "Dansk kontoudtog i DKK udtrukket lokalt til struktureret Excel-tabel",
      },
      {
        src: "/img-eu/da-kontoudtog-pdf-til-excel/reconcile.webp",
        title: "Lokal GDPR-boks uden ekstern serverupload",
        caption: "Lønoverførsler, Skattestyrelsen-indbetalinger og kontonumre forlader aldrig din computer.",
        alt: "GDPR-sikker lokal browser-behandling uden serverupload med saldokontrol",
      },
      {
        src: "/img-eu/da-kontoudtog-pdf-til-excel/export.webp",
        title: "Excel (.xlsx), UTF-8 BOM CSV & MT940 til e-conomic & Dinero",
        caption: "Rigtige talkolonner og fejlfri danske bogstaver (æ, ø, å) klar til bankafstemning.",
        alt: "Eksport til Excel xlsx, CSV UTF-8 BOM og MT940 for e-conomic og Dinero",
      },
    ],
    whyHeading: "Derfor konverterer danske bogholdere og virksomheder kontoudtog lokalt",
    whyLead:
      "At uploade erhvervskontoudtog med medarbejderløn, Skattestyrelsen-referencer og kundenavne til online PDF-sider skaber unødig GDPR-risiko. LocalBankPDF kører 100% lokalt i browseren.",
    whyParagraphs: [
      "Når en kunde afleverer ældre kontoudtog som PDF fra Danske Bank, Nordea eller Jyske Bank, ødelægger manuel kopiering til Excel ofte danske kommadecimaler (12.450,80 DKK) og posteringstekster over flere linjer. Vores lokale pdfjs-dist-motor udtrækker de nøjagtige koordinater og kontrollerer saldoen linje for linje.",
      "I Klassisk Offline-tilstand sendes 0 bytes ud af maskinen. Hvis du ønsker hjælp til kategorisering, maskerer den lokale skjoldfunktion først IBAN og kontonumre.",
    ],
    specTitle: "Danmark-specifikation (DKK) & Bogføring",
    specMetrics: [
      { label: "Danske banker", value: "Danske Bank, Nordea, Jyske Bank, Sydbank" },
      { label: "Valuta & Dato", value: "112.400,00 DKK · DD.MM.ÅÅÅÅ" },
      { label: "Eksportformater", value: "Excel (.xlsx) · CSV BOM · MT940" },
      { label: "Datasikkerhed", value: "0 bytes uploadet · GDPR-sikker" },
    ],
    visualsHeading: "Visuel gennemgang: fra PDF-kontoudtog til afstemt Excel-ark",
    visualsIntro:
      "Se hvordan LocalBankPDF kontrollerer danske bankposteringer på øren og leverer importklare filer til e-conomic, Dinero, Billy og Uniconta.",
    stepsHeading: "Sådan konverterer du kontoudtog PDF til Excel i 3 trin",
    steps: [
      {
        num: "01",
        title: "Slip dit PDF-kontoudtog fra Danske Bank eller Nordea",
        detail: "Vælg én eller flere lokale PDF-filer. Browsermotoren læser alle posteringer direkte i RAM uden upload til en server.",
      },
      {
        num: "02",
        title: "Kontrollér det grønne saldotjek (Δ 0,00 DKK)",
        detail: "Tjek at Primo saldo + Indbetalinger − Udbetalinger stemmer nøjagtigt med Ultimo saldo på udtoget.",
      },
      {
        num: "03",
        title: "Download Excel (.xlsx), CSV UTF-8 BOM eller MT940",
        detail: "Prøv de første 15 linjer gratis med det samme i e-conomic eller Dinero — og lås hele året op med engangskreditter.",
      },
    ],
    compliance: {
      jurisdiction: "Danmark (DK)",
      statuteBadge: "GDPR · Bogføringsloven (5 år) · Digital bogføring",
      heading: "GDPR-databeskyttelse, Bogføringsloven (5 år) & import til e-conomic/Dinero",
      summary:
        "Danske bogholdere og virksomheder skal leve op til både GDPR og den danske Bogføringslovs krav om digital opbevaring, dokumentation og korrekt bankafstemning.",
      rules: [
        {
          code: "GDPR Art. 32",
          title: "Ingen sky-upload af fortrolige bankudtog",
          detail: "I Klassisk Offline-tilstand forlader 0 bytes din computer — ingen tredjepartsserver opbevarer kundens bankdata.",
        },
        {
          code: "BFL 5 år",
          title: "5 års lovpligtig opbevaring af originalbilag",
          detail: "Excel- og CSV-eksport letter bogføringen; gem altid bankens originale PDF-kontoudtog i 5 år fra udløbet af regnskabsåret.",
        },
        {
          code: "e-conomic / Dinero",
          title: "Strukturerede kolonner til bankafstemning",
          detail: "Dato, tekst, beløb og saldo eksporteres rent til hurtig indlæsning i e-conomic, Dinero, Billy og Uniconta.",
        },
        {
          code: "UTF-8 BOM",
          title: "Fejlfri æ, ø og å i dansk Excel",
          detail: "Alle CSV- og Excel-eksportfiler bevarer danske specialtegn uden tegnsæt-problemer.",
        },
      ],
      retentionLabel: "Lovpligtig opbevaringsperiode",
      retentionLaw: "5 år fra udgangen af det regnskabsår, materialet vedrører, i henhold til den danske Bogføringslov.",
      schemaLabel: "Understøttede eksportformater",
      importSchema: "Excel (.xlsx), UTF-8 BOM CSV (e-conomic / Dinero / Billy-kompatibel), SWIFT MT940 (.sta) og OFX 2.2.",
      privacyLabel: "Databeskyttelsesprofil",
      privacyPosture: "100% lokal kørsel i browseren (0 bytes uploadet); lokal maskering af kontonumre ved valgfri AI-kategorisering.",
    },
    capabilitiesHeading: "Det kan du konvertere og afstemme fra danske kontoudtog",
    capabilities: [
      "Udtrækker digitale PDF-kontoudtog fra Danske Bank, Nordea, Jyske Bank, Sydbank, Nykredit og Lunar lokalt.",
      "Genkender DKK-beløb med dansk kommaformat (112.400,00 DKK) og DD.MM.ÅÅÅÅ-datoer automatisk.",
      "Kontrollerer Primo saldo + Indbetalinger − Udbetalinger = Ultimo saldo på tværs af alle sider.",
      "Eksporterer ægte Excel-filer (.xlsx) og UTF-8 BOM CSV med korrekte æ, ø og å.",
      "Genererer også SWIFT MT940 (.sta) og OFX 2.2 til ERP- og økonomisystemer.",
      "Giver fuldt valg mellem 100% offline-tilstand og lokalt maskeret AI-kategorisering.",
    ],
    scopeHeading: "Hvad der er inkluderet og ærlige grænser",
    inScopeTitle: "Inkluderet i denne danske konverter",
    inScope: [
      "100% lokal PDF-udtrækning i browseren med 0 bytes upload i offline-tilstand.",
      "Automatisk matematisk saldokontrol på hver eneste postering.",
      "Direkte eksport til Excel (.xlsx), CSV UTF-8 BOM, MT940 og OFX.",
      "Første 15 linjer gratis uden oprettelse; engangspakker der aldrig udløber.",
    ],
    outScopeTitle: "Hvornår et forudgående skridt er nødvendigt",
    outScope: [
      "Indscannede papirudtog gemt som billeder uden tekstlag kræver først OCR-behandling.",
      "Adgangskodebeskyttede PDF-filer skal låses op lokalt før indlæsning.",
      "Kategoriforslag erstatter ikke bogholderens eller revisorens endelige momskontrol.",
      "Erstatter ikke direkte bankfeed i e-conomic til løbende drift, men er bygget til historiske PDF-udtog og afsluttede konti.",
    ],
    personasHeading: "Hvem sparer tid hver måned med LocalBankPDF i Danmark",
    scenarioLabel: "Situation:",
    outcomeLabel: "Resultat:",
    takeawayLabel: "Fordel:",
    personas: [
      {
        role: "Ekstern bogholder / Revisorassistent",
        badge: "e-conomic bankafstemning",
        scenario: "Modtager 12 månedlige Danske Bank-PDF'er fra en ny ApS-kunde, der har skiftet bank.",
        outcome: "Konverterer hele regnskabsåret lokalt med 0,00 DKK difference og indlæser posteringerne på få minutter.",
        takeaway: "Sparer en hel eftermiddags manuel tastning op til årsafslutning.",
      },
      {
        role: "Økonomichef i dansk SMV",
        badge: "GDPR & Compliance",
        scenario: "Virksomhedens IT-politik forbyder upload af bankudtog med lønposter til eksterne webværktøjer.",
        outcome: "Kører hele konverteringen i offline-tilstand direkte i browseren.",
        takeaway: "Fuld overholdelse af GDPR uden databehandleraftale.",
      },
      {
        role: "Iværksætter / Selvstændig",
        badge: "Dinero & Momsafregning",
        scenario: "Skal hurtigt samle udgifter fra Nordea og firmakort i et rent Excel-ark til momsindberetningen.",
        outcome: "Downloader fejlfrie Excel- og CSV-filer med korrekte tal og danske bogstaver på under et minut.",
        takeaway: "Hurtigere bogføring og færre afstemningsfejl.",
      },
    ],
    pricingHeading: "Engangspakker med sidekreditter — intet abonnement",
    pricingSub:
      "Download de første 15 linjer gratis for at tjekke importen i e-conomic, Dinero eller Excel. Lås ubegrænsede sider op med engangspakker uden udløbsdato.",
    pricingCtaPrefix: "Vælg",
    pricingUnitLabel: "engangskøb · sider",
    faqHeading: "Ofte stillede spørgsmål — Kontoudtog PDF til Excel",
    faqs: [
      {
        q: "Bliver mine kontoudtog fra Danske Bank eller Nordea uploadet til en server?",
        a: "Nej. I Klassisk Offline-tilstand foregår al PDF-læsning og Excel-eksport lokalt i din browser med 0 bytes sendt til serveren.",
      },
      {
        q: "Fungerer æ, ø og å korrekt i dansk Excel og Dinero/e-conomic?",
        a: "Ja. Vi eksporterer ægte .xlsx-filer og CSV med UTF-8 BOM, så alle danske bogstaver og kommatal vises korrekt.",
      },
      {
        q: "Hvordan sikrer værktøjet, at ingen postering mangler på lange PDF'er?",
        a: "Saldokontrollen beregner forventet saldo linje for linje fra primo til ultimo og markerer straks eventuelle differencer.",
      },
      {
        q: "Kan jeg vælge både Excel, CSV og SWIFT MT940?",
        a: "Ja, du kan skifte eksportformat med ét klik mellem Excel (.xlsx), CSV UTF-8 BOM, MT940 (.sta) og OFX 2.2.",
      },
      {
        q: "Er der en løbende månedlig betaling?",
        a: "Nej. De første 15 linjer er gratis, og kreditpakker købes én gang uden abonnement og uden udløb.",
      },
      {
        q: "Skal jeg stadig gemme det originale PDF-kontoudtog?",
        a: "Ja. Ifølge den danske Bogføringslov skal originalt regnskabsmateriale opbevares i 5 år fra udløbet af regnskabsåret.",
      },
    ],
    noticeHeading: "Bemærkning om lokal databeskyttelse og afstemning",
    noticeBody:
      "LocalBankPDF behandler PDF-kontoudtog lokalt i browserens hukommelse i offline-tilstand. Kontrollér altid slutsaldi mod bankens officielle udtog før endelig indberetning.",
    privacyLinkLabel: "Privatlivspolitik",
    termsLinkLabel: "Servicevilkår",
    relatedHeading: "Flere europæiske & nordiske bankkonvertere",
    relatedGlobalHeading: "Specialiserede bank- og formatkonvertere",
  },

  // 9: FI — Archetype 4
  {
    locale: "fi",
    htmlLang: "fi",
    slug: "tiliote-pdf-exceliksi",
    countryName: "Finland",
    nativeCountryName: "Suomi",
    currency: "EUR",
    region: "eu",
    defaultFormat: "xlsx",
    layoutVariant: 4,
    shortFooterLabel: "FI · Tiliote PDF → Excel",
    banksHighlight: "OP Yrityspankki, Nordea, Danske Bank FI",
    formatsHighlight: "Excel (.xlsx) · CSV UTF-8 BOM · Procountor/Netvisor",
    title: "Muunna tiliote PDF Exceliksi ja CSV:ksi paikallisesti (OP, Nordea) | LocalBankPDF",
    metaDescription:
      "Muunna OP:n, Nordean ja Danske Bankin PDF-tiliotteet Excel (.xlsx) ja CSV -muotoon 100 % paikallisesti selaimessa. GDPR-valmis, Kirjanpitolaki (6 v) ja automaattinen saldotäsmäytys EUR-tarkkuudella.",
    eyebrow: "Suomi · EUR · 0 tavua lähetetty · GDPR & Kirjanpitolaki",
    h1: "Muunna tiliote PDF Exceliksi ja CSV:ksi — 100 % paikallisesti selaimessa",
    lead:
      "Pura OP:n, Nordean, Danske Bankin ja Säästöpankin tilitapahtumat suoraan selaimesi muistissa. Alkusaldo, panot, otot ja loppusaldo täsmäytetään automaattisesti 0,00 EUR tarkkuudella.",
    breadcrumbs: {
      home: "Etusivu",
      localeLabel: "Suomi",
      current: "Tiliote PDF → Excel",
    },
    trustBadges: [
      "0 tavua lähetetty (GDPR Art. 32)",
      "Excel (.xlsx), CSV BOM & MT940",
      "Automaattinen saldotäsmäytys (Δ 0,00 EUR)",
      "Valmis Procountoriin, Netvisoriin & Fennoaan",
    ],
    sampleLabel: "OP Yrityspankki (FI · EUR)",
    sampleText: `OP Yrityspankki Tiliote 2026/11
IBAN: FI21 1234 5600 0007 85   Valuutta: EUR
Alkusaldo 31.10.2026: 18.640,50 EUR
03.11.2026  TILISIIRTO HELSINKI STUDIO OY LASKU-614        +5.820,00   24.460,50
06.11.2026  VEROHALLINTO ALV JA TYONANTAJASUORITUKSET      -2.140,00   22.320,50
10.11.2026  TILISIIRTO TOIMISTOVUOKRA ESPOO MARRASKUU      -1.695,30   20.625,20
14.11.2026  KORTTIMAKSU AWS EMEA CLOUD HOSTING               -248,90   20.376,30
19.11.2026  TILISIIRTO TAMPERE TECH OY                     +4.340,00   24.716,30
25.11.2026  SUORAVELOITUS ELISA YRITYSLIITTYMA               -312,50   24.403,80
29.11.2026  PALVELUMAKSU YRITYSTILI OP                        -16,80   24.387,00
Loppusaldo 30.11.2026: 24.387,00 EUR`,
    reconciliationNoteLabel: "Täsmäytyshuomio:",
    reconciliationNote:
      "Tarkistaa Alkusaldo + Panot − Otot = Loppusaldo rivi riviltä OP:n ja Nordean PDF-tiliotteista ennen vientiä Procountoriin, Netvisoriin tai Exceliin.",
    ogImage: "/og/eu/fi-tiliote-pdf-exceliksi.png",
    visuals: [
      {
        src: "/img-eu/fi-tiliote-pdf-exceliksi/ledger.webp",
        title: "Jäsennelty tapahtumataulukko OP:n ja Nordean tiliotteista",
        caption: "PP.KK.VVVV-päivämäärät, viitetiedot, eurosummat pilkkudesimaaleilla ja täsmäytetty juokseva saldo.",
        alt: "Suomalainen PDF-tiliote muunnettuna paikallisesti jäsennellyksi Excel-taulukoksi",
      },
      {
        src: "/img-eu/fi-tiliote-pdf-exceliksi/reconcile.webp",
        title: "Paikallinen GDPR-suojaus ilman pilvilatausta",
        caption: "IBAN-numerot, palkkamaksut ja Verohallinnon maksut pysyvät täysin oman selaimen muistissa.",
        alt: "GDPR-yhteensopiva paikallinen selainsuoritus ilman palvelinlatausta",
      },
      {
        src: "/img-eu/fi-tiliote-pdf-exceliksi/export.webp",
        title: "Excel (.xlsx), UTF-8 BOM CSV & MT940 kirjanpitoon",
        caption: "Puhtaat numeeriset sarakkeet ja oikeat ääkköset (ä, ö) valmiina Procountoriin, Netvisoriin ja Exceliin.",
        alt: "Vienti Excel xlsx, CSV UTF-8 BOM ja MT940 -muotoon suomalaiseen kirjanpitoon",
      },
    ],
    whyHeading: "Miksi suomalaiset tilitoimistot muuntavat PDF-tiliotteet paikallisesti",
    whyLead:
      "Yritysten PDF-tiliotteiden lataaminen tuntemattomiin pilvipalveluihin aiheuttaa tarpeettoman GDPR-riskin IBAN-tietojen, palkkojen ja asiakastietojen osalta. LocalBankPDF toimii täysin selaimessa.",
    whyParagraphs: [
      "Kun historiallisia tiliotteita OP:sta, Nordeasta tai Danske Bankista on saatavilla vain PDF-muodossa (eikä konekielisenä camt.053-tiedostona), manuaalinen kopiointi rikkoo suomalaiset pilkkudesimaalit (1.234,56 EUR) ja katkoo moniriviset maksunsaajatiedot. Paikallinen pdfjs-dist-moottorimme lukee PDF-koordinaatit tarkasti ja tarkistaa jokaisen rivisaldon.",
      "Klassisessa offline-tilassa verkkoon ei lähetetä tavuakaan (0 tavua). Jos haluat avustavaa luokittelua, paikallinen tietosuojakilpi peittää ensin IBAN-tilinumerot ja tunnisteet.",
    ],
    specTitle: "Suomi-erittely (EUR) & Kirjanpito",
    specMetrics: [
      { label: "Suomalaiset pankit", value: "OP, Nordea, Danske Bank, Säästöpankki" },
      { label: "Valuutta & Päiväys", value: "18.640,50 EUR · PP.KK.VVVV" },
      { label: "Vientimuodot", value: "Excel (.xlsx) · CSV BOM · MT940" },
      { label: "Tietoturva", value: "0 tavua lähetetty · GDPR-valmis" },
    ],
    visualsHeading: "Visuaalinen katsaus: PDF-tiliotteesta täsmäytettyyn Excel-tiedostoon",
    visualsIntro:
      "Katso, miten LocalBankPDF varmistaa suomalaisen tiliotteen täsmäytyksen sentilleen ja tuottaa valmiit sarakkeet kirjanpitoon.",
    stepsHeading: "Muunna tiliote PDF Exceliksi 3 helpossa vaiheessa",
    steps: [
      {
        num: "01",
        title: "Pudota OP:n tai Nordean PDF-tiliote paikallisesti",
        detail: "Valitse yksi tai useampi paikallinen PDF-tiedosto. Selainmoottori purkaa rivit heti RAM-muistissa ilman palvelinlatausta.",
      },
      {
        num: "02",
        title: "Vahvista vihreä saldotäsmäytys (Δ 0,00 EUR)",
        detail: "Tarkista, että Alkusaldo + Panot − Otot vastaa tarkalleen tiliotteen Loppusaldoa.",
      },
      {
        num: "03",
        title: "Lataa Excel (.xlsx), UTF-8 BOM CSV tai SWIFT MT940",
        detail: "Kokeile ensimmäiset 15 riviä maksutta heti Excelissä, Procountorissa tai Netvisorissa — ja avaa koko tilikausi kertapaketilla.",
      },
    ],
    compliance: {
      jurisdiction: "Suomi (FI)",
      statuteBadge: "GDPR · Kirjanpitolaki (KPL 2:10, 6–10 v) · EUR",
      heading: "GDPR-tietosuoja, Kirjanpitolain säilytysajat & tilitoimistokäyttö",
      summary:
        "Suomalaisten yritysten ja tilitoimistojen tulee noudattaa EU:n tietosuoja-asetusta (GDPR) sekä Kirjanpitolain (1336/1997) säännöksiä tositteiden säilytyksestä ja kirjausketjun eheydestä.",
      rules: [
        {
          code: "GDPR Art. 32",
          title: "0 tavun paikallinen käsittely ilman pilvipalvelinta",
          detail: "Offline-tilassa asiakkaiden tiliotteet eivät poistu työasemaltasi — kolmannen osapuolen palvelin ei käsittele pankkitietoja.",
        },
        {
          code: "KPL 2 luku 10 §",
          title: "Alkuperäisen PDF-tiliotteen 6 vuoden säilytysvelvollisuus",
          detail: "Excel- ja CSV-vienti nopeuttaa täsmäytystä; säilytä pankin alkuperäinen PDF-tiliote aina vähintään 6 vuotta tilikauden päättymisvuoden lopusta (tilinpäätös 10 v).",
        },
        {
          code: "Procountor / Netvisor",
          title: "Siistit taulukot täsmäytykseen ja raportointiin",
          detail: "Päivämäärä, maksaja/saaja, summa ja juokseva saldo numeerisina sarakkeina helppoon jatkokäsittelyyn.",
        },
        {
          code: "UTF-8 BOM",
          title: "Ääkköset (ä, ö, å) oikein suomenkielisessä Excelissä",
          detail: "Ei rikkinäisiä merkkejä avattaessa CSV- tai .xlsx-tiedostoa Microsoft Excelissä.",
        },
      ],
      retentionLabel: "Lakisääteinen säilytysaika",
      retentionLaw: "6 vuotta sen vuoden lopusta, jonka aikana tilikausi on päättynyt (tositteet ja tiliotteet, KPL 2:10 §); tilinpäätös ja kirjanpitokirjat 10 vuotta.",
      schemaLabel: "Tuetut vientimuodot",
      importSchema: "Natiivi Excel (.xlsx), UTF-8 BOM CSV (Procountor / Netvisor / Fennoa -yhteensopiva), SWIFT MT940 (.sta) ja OFX 2.2.",
      privacyLabel: "Tietosuojaperiaate",
      privacyPosture: "100 % paikallinen selainsuoritus (0 tavua lähetetty); IBAN-numeroiden paikallinen peitto valinnaisessa tekoälytilassa.",
    },
    capabilitiesHeading: "Mitä voit purkaa ja täsmäyttää suomalaisista tiliotteista",
    capabilities: [
      "Lukee digitaaliset PDF-tiliotteet OP:sta, Nordeasta, Danske Bankista, Säästöpankista, Aktiasta ja Holvista paikallisesti.",
      "Tunnistaa eurosummat pilkkudesimaaleilla (18.640,50 EUR) ja PP.KK.VVVV-päivämäärät automaattisesti.",
      "Tarkistaa Alkusaldo + Panot − Otot = Loppusaldo jokaiselta sivulta ja korostaa mahdolliset poikkeamat.",
      "Luo aidot Excel-työkirjat (.xlsx) sekä UTF-8 BOM CSV -tiedostot, joissa ä- ja ö-kirjaimet säilyvät puhtaina.",
      "Tukee myös SWIFT MT940 (.sta) ja OFX 2.2 -vientiä ERP- ja taloushallintojärjestelmiin.",
      "Tarjoaa täysin verkottoman offline-tilan tai paikallisesti peitetyn tekoälyluokittelun.",
    ],
    scopeHeading: "Sisältyvät ominaisuudet ja rehelliset rajat",
    inScopeTitle: "Sisältyy tähän suomalaiseen muuntimeen",
    inScope: [
      "100 % selaimen muistissa toimiva PDF-purku (pdfjs-dist) ilman palvelinlatausta.",
      "Automaattinen rivikohtainen saldotäsmäytys 0,00 EUR tarkkuudella.",
      "Suora vienti Excel (.xlsx), CSV UTF-8 BOM, MT940 ja OFX -muotoihin.",
      "Ensimmäiset 15 riviä maksutta ilman rekisteröitymistä; vanhentumattomat kertapaketit.",
    ],
    outScopeTitle: "Milloin tarvitaan esivalmistelu",
    outScope: [
      "Skannatut paperitiliotteet ilman tekstitasoa edellyttävät ensin OCR-tekstintunnistusta.",
      "Salasanasuojatut PDF-tiedostot tulee avata paikallisesti ennen pudottamista.",
      "Tekoälyn tiliöintiehdotukset eivät korvaa kirjanpitäjän lopullista ALV- ja tilikarttatarkistusta.",
      "Ei korvaa pankin konekielistä camt.053/TITO-aineistonsiirtoa jatkuvassa pankkiyhteydessä, vaan ratkaisee historialliset PDF-tiliotteet.",
    ],
    personasHeading: "Kenelle LocalBankPDF säästää tunteja kuukausittain Suomessa",
    scenarioLabel: "Tilanne:",
    outcomeLabel: "Lopputulos:",
    takeawayLabel: "Hyöty:",
    personas: [
      {
        role: "Kirjanpitäjä tilitoimistossa",
        badge: "Tilinpäätös & Täsmäytys",
        scenario: "Uusi osakeyhtiöasiakas toimittaa 12 kuukauden OP-tiliotteet pelkkinä PDF-tiedostoina tilikauden vaihteessa.",
        outcome: "Muuntaa koko vuoden paikallisesti 0,00 EUR saldopoikkeamalla ja saa siistin Excel-taulukon täsmäytykseen minuuteissa.",
        takeaway: "Poistaa tuntien käsin naputtelun kiireisimpänä tilinpäätöskautena.",
      },
      {
        role: "Talouspäällikkö pk-yrityksessä",
        badge: "GDPR & Tietoturva",
        scenario: "Yrityksen tietoturvapolitiikka kieltää palkkatietoja sisältävien tiliotteiden lataamisen pilvipalveluihin.",
        outcome: "Käsittelee kaikki PDF:t paikallisessa offline-tilassa selaimessa ilman verkkosiirtoa.",
        takeaway: "Täysi GDPR-vaatimustenmukaisuus ilman uusia tietojenkäsittelysopimuksia.",
      },
      {
        role: "Yksinyrittäjä / Toiminimi",
        badge: "ALV-kausi & Seuranta",
        scenario: "Haluaa koota Nordean ja yrityskortin tapahtumat yhteen selkeään Exceliin veroilmoitusta varten.",
        outcome: "Lataa puhtaat taulukot oikeilla ääkkösillä ja luvuilla alle minuutissa.",
        takeaway: "Selkeä kuluseuranta ja vähemmän virheitä kirjanpidossa.",
      },
    ],
    pricingHeading: "Kertamaksulliset sivupaketit — ei kuukausitilausta",
    pricingSub:
      "Lataa ensimmäiset 15 tapahtumariviä maksutta ja testaa tiedosto Excelissä tai kirjanpito-ohjelmassa. Avaa rajoittamattomat rivit vanhentumattomilla kertakrediteillä.",
    pricingCtaPrefix: "Valitse",
    pricingUnitLabel: "kertamaksu · sivua",
    faqHeading: "Usein kysytyt kysymykset — Tiliote PDF Exceliksi",
    faqs: [
      {
        q: "Lähetetäänkö OP:n tai Nordean tiliote-PDF:ni jollekin palvelimelle?",
        a: "Ei koskaan. Klassisessa offline-tilassa koko PDF-purku ja Excel-tiedoston luonti tapahtuu paikallisesti selaimessasi (0 tavua lähetetty).",
      },
      {
        q: "Näkyvätkö ä- ja ö-kirjaimet sekä pilkkudesimaalit oikein Excelissä?",
        a: "Kyllä. Tuotamme natiiveja .xlsx-työkirjoja ja UTF-8 BOM CSV -tiedostoja, jotta ääkköset ja eurosummat avautuvat suoraan oikein Microsoft Excelissä.",
      },
      {
        q: "Miten varmistan, ettei pitkältä tiliotteelta puutu rivejä?",
        a: "Saldotäsmäytys laskee jokaisen rivin juoksevan saldon alkusaldosta loppusaldoon ja varoittaa heti mahdollisesta erotuksesta.",
      },
      {
        q: "Voinko viedä saman tiliotteen sekä Exceliin että SWIFT MT940 -muotoon?",
        a: "Kyllä. Voit vaihtaa vientimuodon yhdellä klikkauksella Excelin (.xlsx), CSV UTF-8 BOM:n, MT940:n (.sta) ja OFX 2.2:n välillä.",
      },
      {
        q: "Sitoudunko kuukausimaksulliseen tilaukseen?",
        a: "Et. Ensimmäiset 15 riviä ovat maksuttomia ja sivupaketit ovat kertamaksuja ilman vanhenemisaikaa.",
      },
      {
        q: "Pitääkö alkuperäinen pankin PDF-tiliote silti säilyttää?",
        a: "Kyllä. Kirjanpitolain (2 luku 10 §) mukaisesti alkuperäiset tositteet ja tiliotteet on säilytettävä vähintään 6 vuotta tilikauden päättymisvuoden lopusta.",
      },
    ],
    noticeHeading: "Huomautus paikallisesta tietosuojasta ja täsmäytyksestä",
    noticeBody:
      "LocalBankPDF purkaa PDF-tiliotteet offline-tilassa vain selaimesi paikallisessa muistissa. Tarkista aina saldot ja yhteissummat pankin virallista tiliotetta vasten ennen veroilmoituksia.",
    privacyLinkLabel: "Tietosuojaseloste",
    termsLinkLabel: "Käyttöehdot",
    relatedHeading: "Muut eurooppalaiset ja pohjoismaiset tiliotemuuntimet",
    relatedGlobalHeading: "Pankki- ja kirjanpitomuuntimet",
  },
];

export function getEuLocalizedConverter(locale: string, slug: string): EuLocalizedConverter | undefined {
  return EU_LOCALIZED_CONVERTERS.find((item) => item.locale === locale && item.slug === slug);
}

export function getEuLocalizedConverterByLocale(locale: SupportedLocale): EuLocalizedConverter | undefined {
  return EU_LOCALIZED_CONVERTERS.find((item) => item.locale === locale);
}

export const EU_CONVERTER_HREFLANG_MAP: Record<string, string> = {
  "x-default": "/converters/bank-statement-pdf-to-excel",
  en: "/converters/bank-statement-pdf-to-excel",
  ...Object.fromEntries(EU_LOCALIZED_CONVERTERS.map((item) => [item.locale, `/${item.locale}/${item.slug}`])),
};
