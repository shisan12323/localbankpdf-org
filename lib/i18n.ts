export type SupportedLocale =
  | "en"
  | "de"
  | "fr"
  | "es"
  | "pl"
  | "nl"
  | "it"
  | "sv"
  | "nb"
  | "da"
  | "fi"
  | "ja"
  | "pt";

export const SUPPORTED_LOCALES: {
  code: SupportedLocale;
  label: string;
  nativeName: string;
  href: string;
}[] = [
  { code: "en", label: "EN", nativeName: "English", href: "/" },
  { code: "de", label: "DE", nativeName: "Deutsch", href: "/de" },
  { code: "fr", label: "FR", nativeName: "Français", href: "/fr" },
  { code: "es", label: "ES", nativeName: "Español", href: "/es" },
  { code: "pl", label: "PL", nativeName: "Polski", href: "/pl" },
  { code: "nl", label: "NL", nativeName: "Nederlands", href: "/nl" },
  { code: "it", label: "IT", nativeName: "Italiano", href: "/it" },
  { code: "sv", label: "SV", nativeName: "Svenska", href: "/sv" },
  { code: "nb", label: "NB", nativeName: "Norsk Bokmål", href: "/nb" },
  { code: "da", label: "DA", nativeName: "Dansk", href: "/da" },
  { code: "fi", label: "FI", nativeName: "Suomi", href: "/fi" },
  { code: "ja", label: "JA", nativeName: "日本語", href: "/ja" },
  { code: "pt", label: "PT", nativeName: "Português", href: "/pt" },
];

export const NON_DEFAULT_LOCALES: Exclude<SupportedLocale, "en">[] = [
  "de",
  "fr",
  "es",
  "pl",
  "nl",
  "it",
  "sv",
  "nb",
  "da",
  "fi",
  "ja",
  "pt",
];

export const LOCALE_HREFLANG_MAP: Record<string, string> = {
  "x-default": "/",
  en: "/",
  de: "/de",
  fr: "/fr",
  es: "/es",
  pl: "/pl",
  nl: "/nl",
  it: "/it",
  sv: "/sv",
  nb: "/nb",
  da: "/da",
  fi: "/fi",
  ja: "/ja",
  pt: "/pt",
};

export interface LocaleCopy {
  locale: SupportedLocale;
  htmlLang: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  zeroUploadBadge: string;
  dropzoneTitle: string;
  dropzoneHint: string;
  pasteTabLabel: string;
  uploadTabLabel: string;
  sampleHeading: string;
  reconciledLabel: string;
  discrepancyLabel: string;
  exportButton: string;
  freeTierNote: string;
  sections: { heading: string; body: string }[];
  nav: {
    converters: string;
    pricing: string;
    library: string;
    about: string;
    signIn: string;
  };
  ogImage: string;
}

export const LOCALE_COPY: Record<SupportedLocale, LocaleCopy> = {
  en: {
    locale: "en",
    htmlLang: "en",
    metaTitle: "LocalBankPDF — Local Bank Statement PDF to Excel, CSV, DATEV & QBO Converter",
    metaDescription:
      "Convert bank statement PDFs to Excel, CSV, QuickBooks QBO, Xero, DATEV EXTF, MT940, FEC, freee, and OFX 100% locally in your browser with zero server upload and automatic balance math checks.",
    eyebrow: "0 Bytes Uploaded · 100% In-Browser Parsing · DSGVO / GDPR Ready",
    h1: "Convert Bank Statement PDFs to Excel, CSV & Accounting Ledgers — Locally",
    subtitle:
      "Extract clean transaction tables from Sparkasse, Chase, BNP Paribas, MUFG, Itaú, and 25+ global banks directly inside your browser. Every row is checked against opening and closing balances before you export.",
    zeroUploadBadge: "0 Bytes Uploaded · Local Browser Engine Active",
    dropzoneTitle: "Drop Bank Statement PDFs Here (Zero Server Upload)",
    dropzoneHint: "Select one or multiple statement PDFs, or load a sample ledger below to inspect the math engine.",
    pasteTabLabel: "Paste Statement Text",
    uploadTabLabel: "Local PDF File",
    sampleHeading: "Instant Sample Statements:",
    reconciledLabel: "Balance Reconciled (0.00 discrepancy)",
    discrepancyLabel: "Balance Discrepancy Detected",
    exportButton: "Download Accounting File",
    freeTierNote: "First 15 rows export free immediately. Unlock unlimited rows & multi-file batching with one-time credit packs.",
    sections: [
      {
        heading: "Why Bookkeepers Choose Zero-Upload Bank Statement Parsing",
        body: "Uploading client bank statements to cloud servers creates unnecessary DSGVO, GDPR, and SOC-2 exposure. LocalBankPDF executes PDF coordinate extraction and ledger reconstruction entirely in your browser tab so sensitive IBANs, payroll runs, and vendor names never cross the network.",
      },
      {
        heading: "Automatic Running-Balance Verification Before Every Import",
        body: "OCR mistakes and wrapped multi-line descriptions silently break accounting imports. Our verification engine calculates opening balance plus credits minus debits against the printed closing balance and checks every row delta so you catch discrepancies before importing into QuickBooks, Xero, or DATEV.",
      },
      {
        heading: "Multi-Region Decimal, Currency & Date Normalization",
        body: "European statements format amounts as 1.234,56 with DD.MM.YYYY dates, US statements use 1,234.56 with MM/DD/YYYY, Japan uses ¥12,340 with YYYY/MM/DD, and Brazil uses R$ 1.234,56. LocalBankPDF auto-detects the regional convention and outputs clean numeric columns ready for reconciliation.",
      },
      {
        heading: "Native Exports for DATEV EXTF, MT940, FEC, QuickBooks, Xero, freee & OFX",
        body: "Skip fragile spreadsheet macros. Generate semicolon-delimited DATEV Buchungsstapel CSVs, SWIFT MT940 (.sta) files, DGFiP French FEC journals, QuickBooks Web Connect (.qbo), Xero Bank CSVs, Japanese freee/Yayoi ledgers, and OFX 2.2 files in one click.",
      },
    ],
    nav: {
      converters: "Converters",
      pricing: "Credit Packs",
      library: "Vault Library",
      about: "Security",
      signIn: "Sign In",
    },
    ogImage: "/og/home.png",
  },
  de: {
    locale: "de",
    htmlLang: "de",
    metaTitle: "LocalBankPDF — Kontoauszug PDF lokal in Excel, DATEV EXTF & MT940 umwandeln",
    metaDescription:
      "Kontoauszug-PDFs 100 % lokal im Browser in Excel, CSV, DATEV EXTF Buchungsstapel und SWIFT MT940 umwandeln. DSGVO-konform ohne Server-Upload mit automatischer Saldenprüfung.",
    eyebrow: "0 Bytes hochgeladen · 100 % lokal im Browser · DSGVO-konform",
    h1: "Kontoauszug-PDF lokal in Excel, DATEV EXTF & MT940 umwandeln",
    subtitle:
      "Extrahieren Sie Buchungszeilen aus Sparkasse, Deutsche Bank, Commerzbank, ING und N26 direkt im Browser. Jede Zeile wird gegen Anfangs- und Endsaldo mathematisch geprüft.",
    zeroUploadBadge: "0 Bytes hochgeladen · Lokale Browser-Engine aktiv",
    dropzoneTitle: "Kontoauszug-PDF hier ablegen (Kein Server-Upload)",
    dropzoneHint: "Wählen Sie eine oder mehrere PDF-Dateien oder laden Sie direkt einen Beispiel-Kontoauszug.",
    pasteTabLabel: "Kontoauszug-Text einfügen",
    uploadTabLabel: "Lokale PDF-Datei",
    sampleHeading: "Beispiel-Kontoauszüge:",
    reconciledLabel: "Saldo abgestimmt (0,00 Differenz)",
    discrepancyLabel: "Saldendifferenz erkannt",
    exportButton: "Buchhaltungsdatei herunterladen",
    freeTierNote: "Die ersten 15 Buchungszeilen sind sofort kostenlos exportierbar. Einmalige Credit-Packs ohne Abo.",
    sections: [
      {
        heading: "DSGVO-konforme Kontoauszug-Verarbeitung ohne Cloud-Upload",
        body: "Sensible Mandantendaten, IBANs und Gehaltszahlungen verlassen bei LocalBankPDF niemals Ihren Rechner. Die komplette PDF-Koordinatenanalyse läuft lokal in Ihrem Browser.",
      },
      {
        heading: "Automatische Saldenprüfung für jeden Kontoauszug",
        body: "Unsere Rechenprüfung vergleicht Anfangssaldo + Haben - Soll mit dem ausgewiesenen Endsaldo und markiert jede abweichende Zeile vor dem DATEV-Import.",
      },
      {
        heading: "DATEV EXTF Buchungsstapel & SWIFT MT940 (.sta) auf Knopfdruck",
        body: "Exportieren Sie direkt im DATEV-EXTF-Format mit Semikolon-Trennung, Soll/Haben-Kennzeichen und deutschem Komma-Dezimalformat oder als SWIFT MT940 (.sta).",
      },
      {
        heading: "Deutsche Zahlen- & Datumsformate automatisch erkannt",
        body: "Beträge wie 1.234,56 EUR und Datumsangaben im Format TT.MM.JJJJ werden sauber normalisiert und für Excel, DATEV, Lexoffice oder sevDesk vorbereitet.",
      },
    ],
    nav: {
      converters: "Konverter",
      pricing: "Credit-Packs",
      library: "Archiv",
      about: "DSGVO & Sicherheit",
      signIn: "Anmelden",
    },
    ogImage: "/og/locale-de.png",
  },
  fr: {
    locale: "fr",
    htmlLang: "fr",
    metaTitle: "LocalBankPDF — Convertir un Relevé Bancaire PDF en Excel, CSV & FEC localement",
    metaDescription:
      "Convertissez vos relevés bancaires PDF BNP Paribas, Société Générale et Crédit Agricole en Excel, CSV et FEC DGFiP 100 % localement dans votre navigateur, conforme RGPD.",
    eyebrow: "0 octet envoyé · Traitement 100 % navigateur · Conforme RGPD",
    h1: "Convertir un Relevé Bancaire PDF en Excel, CSV et FEC sans envoi serveur",
    subtitle:
      "Extrayez vos opérations BNP Paribas, Société Générale, Crédit Agricole ou Revolut directement dans votre navigateur avec contrôle automatique du solde.",
    zeroUploadBadge: "0 octet envoyé · Moteur local actif",
    dropzoneTitle: "Déposez votre relevé bancaire PDF ici (Zéro upload)",
    dropzoneHint: "Importez un ou plusieurs PDF localement ou chargez un exemple de relevé bancaire.",
    pasteTabLabel: "Coller le texte du relevé",
    uploadTabLabel: "Fichier PDF local",
    sampleHeading: "Relevés exemples :",
    reconciledLabel: "Solde vérifié (écart 0,00)",
    discrepancyLabel: "Écart de solde détecté",
    exportButton: "Télécharger le fichier comptable",
    freeTierNote: "Export gratuit jusqu'à 15 lignes. Packs de crédits uniques sans abonnement.",
    sections: [
      {
        heading: "Confidentialité RGPD totale : vos relevés restent sur votre poste",
        body: "Aucun fichier PDF bancaire n'est transmis à un serveur tiers. LocalBankPDF analyse les coordonnées du texte directement dans la mémoire de votre navigateur.",
      },
      {
        heading: "Vérification mathématique du solde avant export comptable",
        body: "Le moteur recalcule ancien solde + crédits - débits et compare chaque ligne au solde progressif afin d'éviter toute erreur dans vos journaux bancaires.",
      },
      {
        heading: "Export natif FEC (Fichier des Écritures Comptables) & Excel",
        body: "Générez des fichiers FEC 18 colonnes séparés par pipes conformes aux exigences DGFiP, ainsi que des classeurs Excel (.xlsx) et CSV UTF-8.",
      },
      {
        heading: "Reconnaissance des formats français et européens",
        body: "Les dates JJ/MM/AAAA et montants 1.234,56 EUR sont automatiquement détectés pour une importation fluide dans Pennylane, Sage, Cegid ou Excel.",
      },
    ],
    nav: {
      converters: "Convertisseurs",
      pricing: "Packs Crédits",
      library: "Bibliothèque",
      about: "Sécurité RGPD",
      signIn: "Connexion",
    },
    ogImage: "/og/locale-fr.png",
  },
  es: {
    locale: "es",
    htmlLang: "es",
    metaTitle: "LocalBankPDF — Convertir Extractos Bancarios PDF a Excel, CSV y OFX Localmente",
    metaDescription:
      "Convierte extractos bancarios PDF de Santander, BBVA y CaixaBank a Excel, CSV, QuickBooks, Xero y OFX 100 % localmente en tu navegador sin subir archivos al servidor y con verificación automática de saldos.",
    eyebrow: "0 Bytes Subidos · Procesamiento 100 % Local · Privacidad RGPD",
    h1: "Convierte Extractos Bancarios PDF a Excel y CSV Directamente en tu Navegador",
    subtitle:
      "Extrae movimientos bancarios con precisión contable sin enviar tus PDFs a la nube. Verifica saldo inicial, débitos, créditos y saldo final antes de exportar.",
    zeroUploadBadge: "0 Bytes Subidos · Motor Local Activo",
    dropzoneTitle: "Arrastra tu extracto bancario PDF aquí (Sin subir al servidor)",
    dropzoneHint: "Selecciona uno o varios archivos PDF locales o carga un extracto de ejemplo.",
    pasteTabLabel: "Pegar texto del extracto",
    uploadTabLabel: "Archivo PDF local",
    sampleHeading: "Extractos de ejemplo:",
    reconciledLabel: "Saldo conciliado (diferencia 0,00)",
    discrepancyLabel: "Diferencia de saldo detectada",
    exportButton: "Descargar archivo contable",
    freeTierNote: "Primeras 15 filas gratis al instante. Paquetes de créditos de pago único sin suscripción.",
    sections: [
      {
        heading: "Cero subida al servidor para máxima confidencialidad bancaria",
        body: "Tus extractos bancarios nunca abandonan tu dispositivo. LocalBankPDF procesa las coordenadas del PDF en tu navegador para proteger IBANs, nóminas y proveedores.",
      },
      {
        heading: "Verificación matemática de saldo acumulado fila por fila",
        body: "Comprueba automáticamente saldo inicial más abonos menos cargos frente al saldo final antes de importar en tu software contable.",
      },
      {
        heading: "Formatos europeos, estadounidenses y latinoamericanos",
        body: "Detecta automáticamente separadores decimales (1.234,56 o 1,234.56) y fechas DD/MM/AAAA o MM/DD/AAAA.",
      },
      {
        heading: "Exportación directa a Excel, CSV, QuickBooks, Xero y OFX 2.2",
        body: "Genera archivos listos para conciliación bancaria sin limpiar columnas manualmente.",
      },
    ],
    nav: {
      converters: "Conversores",
      pricing: "Créditos",
      library: "Biblioteca",
      about: "Seguridad",
      signIn: "Acceder",
    },
    ogImage: "/og/locale-es.png",
  },
  pl: {
    locale: "pl",
    htmlLang: "pl",
    metaTitle: "LocalBankPDF — Konwerter wyciągów bankowych PDF do Excel, CSV i MT940 lokalnie",
    metaDescription:
      "Konwertuj wyciągi bankowe PDF z PKO BP, mBanku, ING i Santandera do Excela (.xlsx), CSV i MT940 w 100% lokalnie w przeglądarce. Zgodność z RODO, 0 bajtów wysłanych na serwer i automatyczna weryfikacja salda.",
    eyebrow: "0 bajtów wysyłanych · 100% lokalnie w przeglądarce · Zgodność z RODO",
    h1: "Konwertuj wyciągi bankowe PDF do Excela, CSV i MT940 — w 100% lokalnie",
    subtitle:
      "Przetwarzaj wyciągi z PKO BP, mBanku, ING Banku Śląskiego i Pekao bezpośrednio w pamięci przeglądarki. Każdy wiersz jest automatycznie sprawdzany pod kątem zgodności salda początkowego i końcowego.",
    zeroUploadBadge: "0 bajtów wysłanych · Lokalny silnik aktywny",
    dropzoneTitle: "Upuść wyciąg bankowy PDF tutaj (Bez wysyłania na serwer)",
    dropzoneHint: "Wybierz jeden lub wiele plików PDF albo wczytaj przykładowy wyciąg, aby sprawdzić weryfikację salda.",
    pasteTabLabel: "Wklej tekst wyciągu",
    uploadTabLabel: "Lokalny plik PDF",
    sampleHeading: "Przykładowe wyciągi:",
    reconciledLabel: "Saldo uzgodnione (różnica 0,00)",
    discrepancyLabel: "Wykryto rozbieżność salda",
    exportButton: "Pobierz plik księgowy",
    freeTierNote: "Pierwsze 15 wierszy wyeksportujesz za darmo od ręki. Jednorazowe pakiety kredytów bez abonamentu.",
    sections: [
      {
        heading: "Pełna zgodność z RODO — zero wysyłania wyciągów do chmury",
        body: "Numery IBAN, wynagrodzenia pracowników i dane kontrahentów nigdy nie opuszczają Twojego komputera. LocalBankPDF odczytuje współrzędne PDF w całości lokalnie w karcie przeglądarki.",
      },
      {
        heading: "Automatyczna kontrola matematyczna salda w każdym wierszu",
        body: "Silnik sprawdza równanie saldo początkowe + uznania − obciążenia = saldo końcowe i oznacza każdą niezgodność przed importem do Comarch Optima, Symfonii, wFirmy lub Excela.",
      },
      {
        heading: "Obsługa polskich formatów PLN, dat DD.MM.RRRR i przecinków dziesiętnych",
        body: "Kwoty zapisane jako 12.450,80 PLN oraz wielowierszowe tytuły przelewów ELIXIR, BLIK i Split Payment są normalizowane do czystych kolumn liczbowych.",
      },
      {
        heading: "Natywny eksport do Excel (.xlsx), CSV UTF-8 BOM i SWIFT MT940 (.sta)",
        body: "Generuj gotowe arkusze Excel bez uszkodzonych polskich znaków oraz pliki MT940 i CSV do szybkiego księgowania wyciągów bankowych i przygotowania danych pod JPK_WB.",
      },
    ],
    nav: {
      converters: "Konwertery",
      pricing: "Pakiety kredytów",
      library: "Archiwum",
      about: "Bezpieczeństwo RODO",
      signIn: "Zaloguj się",
    },
    ogImage: "/og/locale-pl.png",
  },
  nl: {
    locale: "nl",
    htmlLang: "nl",
    metaTitle: "LocalBankPDF — Bankafschrift PDF lokaal omzetten naar Excel, CSV & MT940",
    metaDescription:
      "Zet bankafschrift-PDF's van ING, Rabobank en ABN AMRO 100% lokaal in je browser om naar Excel (.xlsx), CSV en SWIFT MT940 voor Exact Online en Twinfield. AVG-proof met 0 bytes upload.",
    eyebrow: "0 bytes geüpload · 100% lokaal in de browser · AVG / GDPR-proof",
    h1: "Bankafschrift PDF lokaal omzetten naar Excel, CSV & MT940",
    subtitle:
      "Extraheer transactieregels van ING, Rabobank, ABN AMRO en bunq direct in je browsergeheugen. Elke regel wordt automatisch gecontroleerd op begin- en eindsaldo vóór export.",
    zeroUploadBadge: "0 bytes geüpload · Lokale browser-engine actief",
    dropzoneTitle: "Sleep bankafschrift-PDF hierheen (Geen serverupload)",
    dropzoneHint: "Selecteer één of meerdere PDF-bestanden of laad hieronder een voorbeeldbankafschrift.",
    pasteTabLabel: "Tekst van afschrift plakken",
    uploadTabLabel: "Lokaal PDF-bestand",
    sampleHeading: "Voorbeeldbankafschriften:",
    reconciledLabel: "Saldo klopt exact (verschil 0,00)",
    discrepancyLabel: "Saldoverschil gedetecteerd",
    exportButton: "Boekhoudbestand downloaden",
    freeTierNote: "De eerste 15 regels exporteer je direct gratis. Eenmalige creditpakketten zonder abonnement.",
    sections: [
      {
        heading: "AVG-proof verwerken zonder bankafschriften naar de cloud te uploaden",
        body: "IBAN-nummers, salarisbetalingen en klantnamen verlaten nooit jouw werkstation. LocalBankPDF voert de PDF-coördinatenanalyse volledig lokaal in je browsertabblad uit.",
      },
      {
        heading: "Automatische saldocontrole op elke transactieregel",
        body: "De controle-engine verifieert beginsaldo + bij − af tegen het eindsaldo en markeert afwijkingen voordat je importeert in Exact Online, Twinfield, Moneybird of SnelStart.",
      },
      {
        heading: "Directe export naar SWIFT MT940 (.sta), Excel (.xlsx) en CSV",
        body: "Genereer in één klik gestructureerde MT940-bestanden met tags :60F:, :61:, :86: en :62F:, of schone Excel-werkmappen met echte numerieke kolommen.",
      },
      {
        heading: "Nederlandse komma-decimalen en DD-MM-JJJJ data herkend",
        body: "Bedragen zoals 1.234,56 EUR en omschrijvingen over meerdere regels worden foutloos genormaliseerd zonder handmatig macro-werk.",
      },
    ],
    nav: {
      converters: "Converters",
      pricing: "Creditpakketten",
      library: "Bibliotheek",
      about: "AVG & Beveiliging",
      signIn: "Inloggen",
    },
    ogImage: "/og/locale-nl.png",
  },
  it: {
    locale: "it",
    htmlLang: "it",
    metaTitle: "LocalBankPDF — Convertire Estratto Conto PDF in Excel, CSV e MT940 in Locale",
    metaDescription:
      "Converti estratti conto PDF di Intesa Sanpaolo, UniCredit e Fineco in Excel (.xlsx), CSV e MT940 al 100% localmente nel browser senza caricare file sul server. Conforme GDPR con quadratura automatica.",
    eyebrow: "0 byte caricati · Elaborazione 100% nel browser · Conforme GDPR",
    h1: "Converti Estratti Conto PDF in Excel, CSV e Prima Nota — in Locale",
    subtitle:
      "Estrai movimenti bancari da Intesa Sanpaolo, UniCredit, Banco BPM e Fineco direttamente nel browser. Ogni riga viene verificata matematicamente rispetto a saldo iniziale e finale.",
    zeroUploadBadge: "0 byte caricati · Motore locale attivo",
    dropzoneTitle: "Trascina qui l'estratto conto PDF (Zero upload su server)",
    dropzoneHint: "Seleziona uno o più PDF locali oppure carica un estratto conto di esempio per verificare la quadratura.",
    pasteTabLabel: "Incolla testo estratto conto",
    uploadTabLabel: "File PDF locale",
    sampleHeading: "Estratti conto di esempio:",
    reconciledLabel: "Saldo quadrato (scostamento 0,00)",
    discrepancyLabel: "Scostamento di saldo rilevato",
    exportButton: "Scarica file contabile",
    freeTierNote: "Prime 15 righe gratis subito. Pacchetti crediti una tantum senza abbonamento mensile.",
    sections: [
      {
        heading: "Privacy GDPR totale: gli estratti conto restano sul tuo computer",
        body: "IBAN, stipendi, deleghe F24 e fornitori non vengono mai trasmessi a server esterni. LocalBankPDF analizza le coordinate PDF esclusivamente nella memoria locale del browser.",
      },
      {
        heading: "Quadratura matematica automatica del saldo progressivo",
        body: "Il motore controlla saldo iniziale + avere − dare rispetto al saldo finale prima di esportare verso Prima Nota, TeamSystem, Zucchetti, Fatture in Cloud o Excel.",
      },
      {
        heading: "Riconoscimento automatico di importi 1.234,56 EUR e date GG/MM/AAAA",
        body: "Causali bancarie su più righe, bonifici SEPA, addebiti SDD e commissioni vengono strutturati in colonne numeriche pulite pronte per la riconciliazione.",
      },
      {
        heading: "Esportazione nativa in Excel (.xlsx), CSV UTF-8 BOM e SWIFT MT940",
        body: "Scarica fogli Excel nativi o tracciati MT940 e CSV senza errori di codifica o macro manuali.",
      },
    ],
    nav: {
      converters: "Convertitori",
      pricing: "Pacchetti Crediti",
      library: "Archivio",
      about: "Sicurezza GDPR",
      signIn: "Accedi",
    },
    ogImage: "/og/locale-it.png",
  },
  sv: {
    locale: "sv",
    htmlLang: "sv",
    metaTitle: "LocalBankPDF — Konvertera kontoutdrag PDF till Excel & CSV lokalt i webbläsaren",
    metaDescription:
      "Konvertera kontoutdrag i PDF från Swedbank, SEB, Handelsbanken och Nordea till Excel (.xlsx), CSV och MT940 helt lokalt i webbläsaren. GDPR-säkert utan uppladdning med automatisk saldokontroll.",
    eyebrow: "0 byte uppladdade · 100% lokalt i webbläsaren · GDPR-säkert",
    h1: "Konvertera kontoutdrag PDF till Excel och CSV — helt lokalt",
    subtitle:
      "Extrahera transaktioner från Swedbank, SEB, Handelsbanken och Nordea direkt i webbläsaren. Varje rad stäms av mot ingående och utgående balans innan du exporterar till Fortnox, Visma eller Excel.",
    zeroUploadBadge: "0 byte uppladdade · Lokal webbläsarmotor aktiv",
    dropzoneTitle: "Släpp kontoutdrag i PDF här (Ingen serveruppladdning)",
    dropzoneHint: "Välj en eller flera lokala PDF-filer eller ladda ett exempelkontoutdrag nedan.",
    pasteTabLabel: "Klistra in kontoutdragstext",
    uploadTabLabel: "Lokal PDF-fil",
    sampleHeading: "Exempelkontoutdrag:",
    reconciledLabel: "Saldo avstämt (0,00 differens)",
    discrepancyLabel: "Saldodifferens upptäckt",
    exportButton: "Ladda ner bokföringsfil",
    freeTierNote: "Första 15 raderna exporteras gratis direkt. Engångspaket med sidkrediter utan prenumeration.",
    sections: [
      {
        heading: "GDPR-säker bokföring utan att ladda upp kontoutdrag i molnet",
        body: "Bankgiro, kontonummer, löneutbetalningar och leverantörer lämnar aldrig din dator. LocalBankPDF tolkar PDF-koordinater lokalt i webbläsarens RAM-minne.",
      },
      {
        heading: "Automatisk kontroll av ingående och utgående balans",
        body: "Kontrollmotorn verifierar ingående balans + insättningar − uttag = utgående balans rad för rad så att inga avvikelser hamnar i Fortnox, Visma eEkonomi eller Bokio.",
      },
      {
        heading: "Svenska kronor (SEK), ÅÅÅÅ-MM-DD och kommadecimaler",
        body: "Belopp med svensk formatering och flerradiga Bankgiro-/Swish-texter normaliseras automatiskt till rena numeriska kolumner.",
      },
      {
        heading: "Export i ett klick till Excel (.xlsx), CSV UTF-8 BOM & MT940",
        body: "Få klara verifikationsunderlag med korrekta å, ä och ö utan krångliga Excel-makron.",
      },
    ],
    nav: {
      converters: "Konverterare",
      pricing: "Kreditpaket",
      library: "Arkiv",
      about: "Säkerhet & GDPR",
      signIn: "Logga in",
    },
    ogImage: "/og/locale-sv.png",
  },
  nb: {
    locale: "nb",
    htmlLang: "nb",
    metaTitle: "LocalBankPDF — Konverter kontoutskrift PDF til Excel og CSV lokalt i nettleseren",
    metaDescription:
      "Konverter bankkontoutskrifter i PDF fra DNB, Nordea og SpareBank 1 til Excel (.xlsx), CSV og MT940 100% lokalt i nettleseren. GDPR-trygt uten serveropplasting og med automatisk saldokontroll.",
    eyebrow: "0 byte lastet opp · 100% lokalt i nettleseren · GDPR-trygt",
    h1: "Konverter kontoutskrift PDF til Excel og CSV — 100% lokalt",
    subtitle:
      "Trekk ut transaksjonslinjer fra DNB, Nordea, SpareBank 1 og Handelsbanken direkte i nettleseren. Hver linje avstemmes automatisk mot inngående og utgående saldo før eksport til Tripletex, Fiken eller PowerOffice.",
    zeroUploadBadge: "0 byte lastet opp · Lokal motor aktiv",
    dropzoneTitle: "Slipp kontoutskrift (PDF) her (Ingen opplasting til server)",
    dropzoneHint: "Velg én eller flere lokale PDF-filer, eller last inn en eksempelkontoutskrift nedenfor.",
    pasteTabLabel: "Lim inn tekst fra kontoutskrift",
    uploadTabLabel: "Lokal PDF-fil",
    sampleHeading: "Eksempelkontoutskrifter:",
    reconciledLabel: "Saldo avstemt (0,00 avvik)",
    discrepancyLabel: "Saldoavvik oppdaget",
    exportButton: "Last ned regnskapsfil",
    freeTierNote: "De første 15 linjene eksporteres gratis med én gang. Engangspakker med sidekreditter uten abonnement.",
    sections: [
      {
        heading: "Null opplasting til skyen for full GDPR-sikkerhet",
        body: "Kontonumre, KID-referanser, lønn og leverandørbetalinger forlater aldri din egen maskin. LocalBankPDF leser PDF-strukturen lokalt i nettleserminnet.",
      },
      {
        heading: "Automatisk matematisk avstemming av løpende saldo",
        body: "Verifiseringsmotoren sjekker inngående saldo + inn − ut = utgående saldo for hver linje, slik at du oppdager avvik før import til Tripletex, Fiken eller 24SevenOffice.",
      },
      {
        heading: "Norske kroner (NOK), DD.MM.ÅÅÅÅ og komma-desimaler",
        body: "AvtaleGiro, Vipps-oppgjør og lange forklaringstekster konverteres til ryddige tallkolonner klare for bankavstemming.",
      },
      {
        heading: "Eksport til Excel (.xlsx), CSV UTF-8 BOM og SWIFT MT940",
        body: "Last ned rene Excel-arbeidsbøker med riktig æ, ø og å uten manuell rydding.",
      },
    ],
    nav: {
      converters: "Konverterere",
      pricing: "Kredittpakker",
      library: "Arkiv",
      about: "Sikkerhet & GDPR",
      signIn: "Logg inn",
    },
    ogImage: "/og/locale-nb.png",
  },
  da: {
    locale: "da",
    htmlLang: "da",
    metaTitle: "LocalBankPDF — Konvertér kontoudtog PDF til Excel & CSV lokalt i browseren",
    metaDescription:
      "Konvertér bankkontoudtog i PDF fra Danske Bank, Nordea og Jyske Bank til Excel (.xlsx), CSV og MT940 100% lokalt i browseren. GDPR-sikker uden serverupload og med automatisk saldokontrol.",
    eyebrow: "0 bytes uploadet · 100% lokalt i browseren · GDPR-sikker",
    h1: "Konvertér kontoudtog PDF til Excel og CSV — 100% lokalt",
    subtitle:
      "Udtræk posteringer fra Danske Bank, Nordea, Jyske Bank og Sydbank direkte i din browser. Hver linje afstemmes automatisk mod primo- og ultimosaldo før import i e-conomic, Dinero eller Billy.",
    zeroUploadBadge: "0 bytes uploadet · Lokal browsermotor aktiv",
    dropzoneTitle: "Slip kontoudtog (PDF) her (Ingen serverupload)",
    dropzoneHint: "Vælg én eller flere lokale PDF-filer, eller indlæs et eksempelkontoudtog herunder.",
    pasteTabLabel: "Indsæt tekst fra kontoudtog",
    uploadTabLabel: "Lokal PDF-fil",
    sampleHeading: "Eksempelkontoudtog:",
    reconciledLabel: "Saldo afstemt (0,00 difference)",
    discrepancyLabel: "Saldodifference fundet",
    exportButton: "Download bogføringsfil",
    freeTierNote: "De første 15 linjer eksporteres gratis med det samme. Engangspakker uden abonnement.",
    sections: [
      {
        heading: "Fuld GDPR-beskyttelse uden upload af bankbilag til eksterne servere",
        body: "Kontonumre, FIK-kort, lønudbetalinger og kundenavne bliver lokalt på din computer. LocalBankPDF udtrækker PDF-data udelukkende i browserens hukommelse.",
      },
      {
        heading: "Automatisk saldokontrol fra primo til ultimo",
        body: "Kontrolmotoren beregner primo saldo + indbetalinger − udbetalinger = ultimo saldo på hver postering før import i e-conomic, Dinero eller Uniconta.",
      },
      {
        heading: "Danske kroner (DKK), DD.MM.ÅÅÅÅ og dansk kommaformat",
        body: "Beløb som 12.450,80 DKK og posteringstekster over flere linjer normaliseres til rene numeriske kolonner med korrekt æ, ø og å.",
      },
      {
        heading: "Eksport i ét klik til Excel (.xlsx), CSV UTF-8 BOM og MT940",
        body: "Slip for skrøbelige regnearksmakroer og download klar bankafstemning på få sekunder.",
      },
    ],
    nav: {
      converters: "Konvertere",
      pricing: "Kreditpakker",
      library: "Arkiv",
      about: "Sikkerhed & GDPR",
      signIn: "Log ind",
    },
    ogImage: "/og/locale-da.png",
  },
  fi: {
    locale: "fi",
    htmlLang: "fi",
    metaTitle: "LocalBankPDF — Muunna tiliote PDF Exceliksi ja CSV:ksi paikallisesti selaimessa",
    metaDescription:
      "Muunna OP:n, Nordean ja Danske Bankin tiliote-PDF:t Excel (.xlsx), CSV ja MT940 -muotoon 100 % paikallisesti selaimessa. GDPR-yhteensopiva ilman palvelinlatausta ja automaattisella saldotarkistuksella.",
    eyebrow: "0 tavua lähetetty · 100 % paikallinen selainsuoritus · GDPR-valmis",
    h1: "Muunna tiliote PDF Exceliksi ja CSV:ksi — täysin paikallisesti",
    subtitle:
      "Pura tapahtumarivit OP:n, Nordean, Danske Bankin ja Säästöpankin PDF-tiliotteista suoraan selaimessa. Jokainen rivi täsmäytetään alkusaldon ja loppusaldon kanssa ennen vientiä Procountoriin, Netvisoriin tai Exceliin.",
    zeroUploadBadge: "0 tavua lähetetty · Paikallinen selainmoottori aktiivinen",
    dropzoneTitle: "Pudota tiliote-PDF tähän (Ei palvelinlatausta)",
    dropzoneHint: "Valitse yksi tai useampi paikallinen PDF-tiedosto tai lataa esimerkkitiliote alta.",
    pasteTabLabel: "Liitä tiliotteen teksti",
    uploadTabLabel: "Paikallinen PDF-tiedosto",
    sampleHeading: "Esimerkkitiliotteet:",
    reconciledLabel: "Saldo täsmää (erotus 0,00)",
    discrepancyLabel: "Saldoerotus havaittu",
    exportButton: "Lataa kirjanpitotiedosto",
    freeTierNote: "Ensimmäiset 15 riviä maksutta heti. Kertamaksulliset sivupaketit ilman kuukausitilausta.",
    sections: [
      {
        heading: "GDPR-turvallinen tiliotteen käsittely ilman pilvipalvelulähetystä",
        body: "IBAN-tilinumerot, palkkatapahtumat ja asiakastiedot eivät koskaan poistu laitteeltasi. LocalBankPDF käsittelee PDF-koordinaatit kokonaan selaimen muistissa.",
      },
      {
        heading: "Automaattinen alkusaldon ja loppusaldon täsmäytys",
        body: "Tarkistusmoottori laskee alkusaldo + panot − otot = loppusaldo jokaiselle riville, jotta virheet löytyvät ennen vientiä Procountoriin, Netvisoriin, Fennoaan tai Exceliin.",
      },
      {
        heading: "Suomalaiset eurosummat (1.234,56 EUR), viitenumerot ja PP.KK.VVVV",
        body: "Moniriviset maksunsaajatiedot, SEPA-tilisiirrot ja pilkkudesimaalit muunnetaan siisteiksi numeerisiksi sarakkeiksi ääkköset (ä, ö) säilyttäen.",
      },
      {
        heading: "Suora vienti Excel (.xlsx), UTF-8 BOM CSV ja SWIFT MT940 -muotoon",
        body: "Lataa valmiit kirjanpitotiedostot yhdellä napsautuksella ilman manuaalista kopiointia.",
      },
    ],
    nav: {
      converters: "Muuntimet",
      pricing: "Krediittipaketit",
      library: "Arkisto",
      about: "Tietoturva & GDPR",
      signIn: "Kirjaudu",
    },
    ogImage: "/og/locale-fi.png",
  },
  ja: {
    locale: "ja",
    htmlLang: "ja",
    metaTitle: "LocalBankPDF — 銀行明細PDFをExcel・CSV・freee・弥生会計へローカル変換",
    metaDescription:
      "三菱UFJ銀行・三井住友銀行の入出金明細PDFをサーバー送信なし・ブラウザ内ローカル処理でExcel、CSV、freee、弥生会計形式へ変換。残高検算機能付き。",
    eyebrow: "サーバー送信 0 バイト · 100% ブラウザ内処理 · 残高自動検算",
    h1: "銀行明細PDFをExcel・CSV・freee・弥生会計へ安全にローカル変換",
    subtitle:
      "三菱UFJ銀行（MUFG）や三井住友銀行（SMBC）の入出金明細PDFをブラウザ内で直接解析。期首残高と期末残高の自動検算を行い、誤差0円で会計ソフトへ取り込めます。",
    zeroUploadBadge: "サーバー送信 0 バイト · ローカル解析エンジン稼働中",
    dropzoneTitle: "銀行明細PDFをここにドロップ（サーバー送信なし）",
    dropzoneHint: "PDFファイルを選択するか、下のサンプル明細からすぐに検算と変換を試せます。",
    pasteTabLabel: "明細テキスト貼付",
    uploadTabLabel: "ローカルPDFファイル",
    sampleHeading: "サンプル明細：",
    reconciledLabel: "残高検算OK（差額 0.00）",
    discrepancyLabel: "残高の不一致を検出",
    exportButton: "会計ファイルをダウンロード",
    freeTierNote: "最初の15行は無料で即時ダウンロード可能。買い切りクレジットパックで全行・一括変換に対応。",
    sections: [
      {
        heading: "外部サーバーに送信しない完全ローカル解析",
        body: "法人口座の入出金明細や給与振込データをクラウドにアップロードする必要はありません。PDF座標解析はすべてブラウザ内で完結します。",
      },
      {
        heading: "期首残高・入出金・期末残高の自動検算エンジン",
        body: "各取引行の残高推移を1行ずつ検証し、読み取り漏れや桁ズレをリアルタイムでハイライト表示します。",
      },
      {
        heading: "freee・弥生会計・Excel (.xlsx) へワンクリック出力",
        body: "UTF-8 BOM付きのfreee取込CSV、弥生会計仕訳CSV、標準Excelブックをワンクリックで生成します。",
      },
      {
        heading: "日本円（¥）・和暦/西暦 YYYY/MM/DD 形式を自動認識",
        body: "日本国内の銀行明細フォーマットはもちろん、外貨口座（USD・EUR）の明細も自動判別して正規化します。",
      },
    ],
    nav: {
      converters: "変換ツール",
      pricing: "クレジット購入",
      library: "履歴ライブラリ",
      about: "セキュリティ",
      signIn: "ログイン",
    },
    ogImage: "/og/locale-ja.png",
  },
  pt: {
    locale: "pt",
    htmlLang: "pt",
    metaTitle: "LocalBankPDF — Converter Extrato Bancário PDF para Excel, CSV e OFX Localmente",
    metaDescription:
      "Converta extratos bancários PDF do Itaú, Bradesco e Nubank para Excel, CSV e OFX 2.2 100 % localmente no navegador, sem envio para servidor e com conferência automática de saldo.",
    eyebrow: "0 Bytes Enviados · Processamento 100 % Local · LGPD / GDPR",
    h1: "Converta Extratos Bancários PDF para Excel, CSV e OFX no Seu Navegador",
    subtitle:
      "Extraia lançamentos de Itaú, Bradesco, Nubank e bancos internacionais localmente com conferência automática de saldo anterior e saldo final.",
    zeroUploadBadge: "0 Bytes Enviados · Motor Local Ativo",
    dropzoneTitle: "Arraste seu extrato bancário PDF aqui (Zero envio ao servidor)",
    dropzoneHint: "Selecione um ou mais PDFs no seu computador ou carregue um extrato de exemplo.",
    pasteTabLabel: "Colar texto do extrato",
    uploadTabLabel: "Arquivo PDF local",
    sampleHeading: "Extratos de exemplo:",
    reconciledLabel: "Saldo conciliado (diferença 0,00)",
    discrepancyLabel: "Diferença de saldo detectada",
    exportButton: "Baixar arquivo contábil",
    freeTierNote: "Primeiras 15 linhas grátis na hora. Pacotes avulsos de créditos sem mensalidade.",
    sections: [
      {
        heading: "Privacidade LGPD total: seus extratos nunca saem do navegador",
        body: "LocalBankPDF lê o PDF localmente no seu dispositivo. Dados de PIX, boletos, folha de pagamento e contas empresariais permanecem sob seu controle.",
      },
      {
        heading: "Conferência matemática automática de saldo linha por linha",
        body: "Validamos saldo anterior + créditos - débitos contra o saldo final impresso no extrato para eliminar divergências antes da conciliação.",
      },
      {
        heading: "Exportação nativa para OFX 2.2, Excel (.xlsx) e CSV",
        body: "Importe seus extratos diretamente no Conta Azul, Omie, Nibo, QuickBooks ou planilhas Excel com números formatados corretamente.",
      },
      {
        heading: "Reconhecimento automático de R$ 1.234,56 e datas DD/MM/AAAA",
        body: "O motor identifica automaticamente o padrão brasileiro de moeda e datas, além de suportar extratos em USD, EUR e JPY.",
      },
    ],
    nav: {
      converters: "Conversores",
      pricing: "Créditos",
      library: "Biblioteca",
      about: "Segurança",
      signIn: "Entrar",
    },
    ogImage: "/og/locale-pt.png",
  },
};

export function getLocaleCopy(locale: string): LocaleCopy {
  if (locale in LOCALE_COPY) {
    return LOCALE_COPY[locale as SupportedLocale];
  }
  return LOCALE_COPY.en;
}
