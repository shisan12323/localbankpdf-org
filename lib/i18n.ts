export type SupportedLocale = "en" | "de" | "fr" | "ja" | "es" | "pt";

export const SUPPORTED_LOCALES: { code: SupportedLocale; label: string; nativeName: string; href: string }[] = [
  { code: "en", label: "EN", nativeName: "English", href: "/" },
  { code: "de", label: "DE", nativeName: "Deutsch", href: "/de" },
  { code: "fr", label: "FR", nativeName: "Français", href: "/fr" },
  { code: "ja", label: "JA", nativeName: "日本語", href: "/ja" },
  { code: "es", label: "ES", nativeName: "Español", href: "/es" },
  { code: "pt", label: "PT", nativeName: "Português", href: "/pt" },
];

export const NON_DEFAULT_LOCALES: Exclude<SupportedLocale, "en">[] = ["de", "fr", "ja", "es", "pt"];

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
  es: {
    locale: "es",
    htmlLang: "es",
    metaTitle: "LocalBankPDF — Convertir Extractos Bancarios PDF a Excel, CSV y OFX Localmente",
    metaDescription:
      "Convierte extractos bancarios PDF a Excel, CSV, QuickBooks, Xero y OFX 100 % localmente en tu navegador sin subir archivos al servidor y con verificación automática de saldos.",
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
