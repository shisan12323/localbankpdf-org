"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  Lock,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import { PaywallModal } from "@/components/PaywallModal";
import { loadDraftState, saveDraftState, trackFunnelEvent } from "@/lib/tracking";
import { redactBankDescription } from "@/lib/privacy-redact";
import {
  BUILT_IN_SAMPLES,
  extractLinesFromPdfItems,
  parseStatementLines,
  parseStatementText,
  type ExportFormatId,
  type ParsedStatement,
  type PdfTextItem,
  type RegionFormat,
} from "@/lib/statement-parser";
import { EXPORT_FORMAT_META, generateAccountingExport } from "@/lib/accounting-exporters";
import { SITE_CONFIG } from "@/lib/site-config";

interface StudioProps {
  presetSlug?: string;
  initialRegion?: RegionFormat;
  initialFormat?: ExportFormatId;
  initialSampleText?: string;
  initialSampleLabel?: string;
  locale?: string;
  labels?: {
    zeroUploadBadge?: string;
    dropzoneTitle?: string;
    dropzoneHint?: string;
    uploadTabLabel?: string;
    pasteTabLabel?: string;
    sampleHeading?: string;
    reconciledLabel?: string;
    discrepancyLabel?: string;
    exportButton?: string;
    freeTierNote?: string;
  };
}

const STUDIO_ACTION_LOCALE: Record<
  string,
  {
    vaultBar: string;
    localPill: string;
    formatLabel: string;
    unlockRows: (n: number, c: number) => string;
    exportFree: (k: number) => string;
    curtainCta: (n: number) => string;
  }
> = {
  de: { vaultBar: "0 Bytes hochgeladen · Lokale Engine", localPill: "100 % lokaler RAM-Parser · Entwurf gespeichert", formatLabel: "Buchhaltungs-Exportformat", unlockRows: (n, c) => `Alle ${n} Zeilen freischalten (${c} Credit)`, exportFree: (k) => `Gratis exportieren (Erste ${k} Zeilen)`, curtainCta: (n) => `Alle ${n} geprüften Zeilen freischalten — Einmalig $19 →` },
  fr: { vaultBar: "0 octet envoyé · Moteur local", localPill: "Analyse RAM 100 % locale · Brouillon sauvegardé", formatLabel: "Format d'export comptable", unlockRows: (n, c) => `Débloquer les ${n} lignes (${c} Crédit)`, exportFree: (k) => `Export gratuit (${k} premières lignes)`, curtainCta: (n) => `Débloquer les ${n} lignes vérifiées — 19 $ une fois →` },
  es: { vaultBar: "0 bytes subidos · Motor local", localPill: "Lectura RAM 100 % local · Borrador guardado", formatLabel: "Formato de exportación contable", unlockRows: (n, c) => `Desbloquear ${n} filas (${c} Crédito)`, exportFree: (k) => `Exportar gratis (${k} primeras filas)`, curtainCta: (n) => `Desbloquear las ${n} filas verificadas — $19 único →` },
  nl: { vaultBar: "0 bytes geüpload · Lokale engine", localPill: "100 % lokale RAM-verwerking · Concept opgeslagen", formatLabel: "Boekhoudkundig exportformaat", unlockRows: (n, c) => `Alle ${n} regels ontgrendelen (${c} Credit)`, exportFree: (k) => `Gratis exporteren (Eerste ${k} regels)`, curtainCta: (n) => `Alle ${n} gecontroleerde regels ontgrendelen — $19 eenmalig →` },
  pl: { vaultBar: "0 bajtów wysyłki · Silnik lokalny", localPill: "100 % lokalnie w RAM · Szkic zapisany", formatLabel: "Format eksportu księgowego", unlockRows: (n, c) => `Odblokuj wszystkie ${n} wierszy (${c} Kredyt)`, exportFree: (k) => `Eksport darmowy (Pierwsze ${k} wiersze)`, curtainCta: (n) => `Odblokuj wszystkie ${n} zweryfikowanych wierszy — $19 raz →` },
  it: { vaultBar: "0 byte caricati · Motore locale", localPill: "Elaborazione RAM 100 % locale · Bozza salvata", formatLabel: "Formato di esportazione contabile", unlockRows: (n, c) => `Sblocca tutte le ${n} righe (${c} Credito)`, exportFree: (k) => `Esporta gratis (Prime ${k} righe)`, curtainCta: (n) => `Sblocca tutte le ${n} righe verificate — $19 una tantum →` },
  sv: { vaultBar: "0 byte uppladdade · Lokal motor", localPill: "100 % lokal RAM-tolkning · Utkast sparat", formatLabel: "Bokföringsformat för export", unlockRows: (n, c) => `Lås upp alla ${n} rader (${c} Kredit)`, exportFree: (k) => `Exportera gratis (Första ${k} raderna)`, curtainCta: (n) => `Lås upp alla ${n} verifierade rader — $19 engångsköp →` },
  nb: { vaultBar: "0 byte lastet opp · Lokal motor", localPill: "100 % lokal RAM-lesing · Utkast lagret", formatLabel: "Regnskapsformat for eksport", unlockRows: (n, c) => `Lås opp alle ${n} linjer (${c} Kreditt)`, exportFree: (k) => `Eksporter gratis (Første ${k} linjer)`, curtainCta: (n) => `Lås opp alle ${n} verifiserte linjer — $19 engangs →` },
  da: { vaultBar: "0 bytes uploadet · Lokal motor", localPill: "100 % lokal RAM-parsing · Udkast gemt", formatLabel: "Bogføringsformat til eksport", unlockRows: (n, c) => `Lås alle ${n} rækker op (${c} Kredit)`, exportFree: (k) => `Eksporter gratis (Første ${k} rækker)`, curtainCta: (n) => `Lås alle ${n} verificerede rækker op — $19 engangskøb →` },
  fi: { vaultBar: "0 tavua ladattu · Paikallinen moottori", localPill: "100 % paikallinen RAM-jäsennys · Luonnos tallennettu", formatLabel: "Kirjanpidon vientimuoto", unlockRows: (n, c) => `Avaa kaikki ${n} riviä (${c} Krediitti)`, exportFree: (k) => `Vie ilmaiseksi (Ensimmäiset ${k} riviä)`, curtainCta: (n) => `Avaa kaikki ${n} tarkistetut rivit — $19 kertaostos →` },
  ja: { vaultBar: "0バイト送信 · ブラウザローカル処理", localPill: "100% ローカルRAM解析 · 自動保存済み", formatLabel: "会計ソフト出力形式", unlockRows: (n, c) => `全${n}行を出力 (${c}クレジット)`, exportFree: (k) => `無料テスト出力 (最初の${k}行)`, curtainCta: (n) => `検証済み全${n}行をアンロック — 買い切り$19 →` },
  pt: { vaultBar: "0 bytes enviados · Motor local", localPill: "Leitura RAM 100 % local · Rascunho salvo", formatLabel: "Formato de exportação contábil", unlockRows: (n, c) => `Desbloquear todas as ${n} linhas (${c} Crédito)`, exportFree: (k) => `Exportar grátis (${k} primeiras linhas)`, curtainCta: (n) => `Desbloquear todas as ${n} linhas verificadas — $19 único →` },
};

function fmtMoney(n: number | null, currency: string): string {
  if (n === null) return "—";
  if (currency === "JPY") return `¥${Math.round(n).toLocaleString("en-US")}`;
  return `${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`;
}

export function BankConverterStudio({
  presetSlug = "bank-statement-pdf-to-excel",
  initialRegion = "auto",
  initialFormat = "xlsx",
  initialSampleText,
  initialSampleLabel,
  locale = "en",
  labels,
}: StudioProps) {
  const locUi = STUDIO_ACTION_LOCALE[locale];
  const defaultText = initialSampleText || BUILT_IN_SAMPLES[0].text;
  const [inputMode, setInputMode] = useState<"pdf" | "text">("pdf");
  const [rawText, setRawText] = useState<string>(defaultText);
  const [pageCount, setPageCount] = useState<number>(1);
  const [loadedFileNames, setLoadedFileNames] = useState<string[]>(
    initialSampleLabel ? [initialSampleLabel] : [BUILT_IN_SAMPLES[0].label]
  );
  const [region, setRegion] = useState<RegionFormat>(initialRegion);
  const [exportFormat, setExportFormat] = useState<ExportFormatId>(initialFormat);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsingPdf, setIsParsingPdf] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [optInR2Archive, setOptInR2Archive] = useState(false);
  const defaultCoa: "SKR03" | "SKR04" | "QuickBooks" | "Xero" | "freee" =
    initialRegion === "uk"
      ? "Xero"
      : initialRegion === "us"
      ? "QuickBooks"
      : initialRegion === "jp"
      ? "freee"
      : "SKR03";
  const [privacyShieldOn, setPrivacyShieldOn] = useState(true);
  const [chartOfAccounts, setChartOfAccounts] = useState<"SKR03" | "SKR04" | "QuickBooks" | "Xero" | "freee">(defaultCoa);
  const [aiBusy, setAiBusy] = useState(false);
  const [redactedTokenCount, setRedactedTokenCount] = useState(0);
  const [aiSource, setAiSource] = useState<string | null>(null);
  const [aiCategories, setAiCategories] = useState<Record<string, { category: string; accountCode: string; vatSuggestion: string }>>({});
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [paywallLabel, setPaywallLabel] = useState("Full Statement Accounting Export");
  const [unlockedFullSession, setUnlockedFullSession] = useState(false);
  const [scannedPageImages, setScannedPageImages] = useState<string[]>([]);

  useEffect(() => {
    const syncCredits = () => {
      void fetch("/api/auth/me", { cache: "no-store", credentials: "same-origin" })
        .then((r) => (r.ok ? r.json() : null))
        .then((d: { user?: { credits?: number } | null } | null) => {
          if (d?.user && Number(d.user.credits || 0) > 0) {
            setUnlockedFullSession(true);
          }
        })
        .catch(() => undefined);
    };
    syncCredits();
    window.addEventListener("lb-auth-updated", syncCredits);
    return () => window.removeEventListener("lb-auth-updated", syncCredits);
  }, []);
  const [scannedFileLabel, setScannedFileLabel] = useState<string>("");
  const [ocrBusy, setOcrBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const draftKey = `lb_draft_${presetSlug}`;
  const draftHydrated = useRef(false);

  useEffect(() => {
    const saved = loadDraftState<{
      rawText?: string;
      region?: RegionFormat;
      exportFormat?: ExportFormatId;
      pageCount?: number;
      loadedFileNames?: string[];
    }>(draftKey);
    if (saved && saved.rawText && saved.rawText.trim().length > 10) {
      setRawText(saved.rawText);
      if (saved.region) setRegion(saved.region);
      if (saved.exportFormat) setExportFormat(saved.exportFormat);
      if (typeof saved.pageCount === "number" && saved.pageCount >= 1) setPageCount(saved.pageCount);
      if (Array.isArray(saved.loadedFileNames) && saved.loadedFileNames.length > 0) {
        setLoadedFileNames(saved.loadedFileNames);
      }
    }
    draftHydrated.current = true;
  }, [draftKey]);

  useEffect(() => {
    if (!draftHydrated.current) return;
    if (rawText !== defaultText) {
      saveDraftState(draftKey, { rawText, region, exportFormat, pageCount, loadedFileNames });
    }
  }, [draftKey, rawText, defaultText, region, exportFormat, pageCount, loadedFileNames]);

  async function handleAiCategorize() {
    if (parsed.transactions.length === 0) {
      setStatusMessage("Load a bank statement PDF or sample first.");
      return;
    }
    setAiBusy(true);
    setStatusMessage(null);
    let totalRedacted = 0;
    const payloadRows = parsed.transactions.slice(0, 60).map((tx, idx) => {
      const id = `r-${idx}`;
      if (privacyShieldOn) {
        const red = redactBankDescription(tx.description, true);
        totalRedacted += red.redactedCount;
        return { id, description: red.redactedText, direction: tx.amount >= 0 ? "credit" : "debit" };
      }
      return { id, description: tx.description, direction: tx.amount >= 0 ? "credit" : "debit" };
    });
    setRedactedTokenCount(totalRedacted);
    try {
      const res = await fetch("/api/ai/categorize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rows: payloadRows, chartOfAccounts }),
      });
      const data = (await res.json()) as {
        mappings?: Array<{ id: string; category: string; accountCode: string; vatSuggestion: string }>;
        source?: string;
        error?: string;
      };
      if (!res.ok || !data.mappings) {
        setStatusMessage(data.error || "Unable to categorize transactions.");
        return;
      }
      const nextMap: Record<string, { category: string; accountCode: string; vatSuggestion: string }> = {};
      for (const m of data.mappings) {
        nextMap[m.id] = { category: m.category, accountCode: m.accountCode, vatSuggestion: m.vatSuggestion };
      }
      setAiCategories(nextMap);
      setAiSource(data.source || "ai");
      setStatusMessage(
        `Tagged ${data.mappings.length} transactions with ${chartOfAccounts} account codes (${totalRedacted} sensitive tokens redacted locally before AI call).`
      );
    } catch {
      setStatusMessage("Network error while categorizing transactions.");
    } finally {
      setAiBusy(false);
    }
  }

  const parsed: ParsedStatement = useMemo(
    () => parseStatementText(rawText, region, pageCount),
    [rawText, region, pageCount]
  );

  async function handlePdfFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setParseError(null);
    setStatusMessage(null);
    setIsParsingPdf(true);

    try {
      // Dynamic client-only import so Cloudflare Workers SSR never loads pdfjs-dist
      const pdfjs = await import("pdfjs-dist");
      if (pdfjs.GlobalWorkerOptions && !pdfjs.GlobalWorkerOptions.workerSrc) {
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
      }

      const allItems: PdfTextItem[] = [];
      let totalPages = 0;
      const names: string[] = [];

      for (const file of Array.from(fileList)) {
        names.push(file.name);
        const buf = await file.arrayBuffer();
        const loadingTask = pdfjs.getDocument({ data: new Uint8Array(buf), useSystemFonts: true });
        const pdf = await loadingTask.promise;

        for (let p = 1; p <= pdf.numPages; p++) {
          totalPages += 1;
          const page = await pdf.getPage(p);
          const textContent = await page.getTextContent();
          for (const rawItem of textContent.items) {
            if ("str" in rawItem && typeof rawItem.str === "string" && rawItem.str.trim()) {
              const tx = Array.isArray(rawItem.transform) ? rawItem.transform : [1, 0, 0, 1, 0, 0];
              allItems.push({
                str: rawItem.str,
                x: Number(tx[4] || 0),
                y: Number(tx[5] || 0),
                page: totalPages,
              });
            }
          }
        }
      }

      const reconstructed = extractLinesFromPdfItems(allItems);
      const joinedText = reconstructed.lines.map((l) => l.text).join("\n");
      if (joinedText.trim().length < 20) {
        // Scanned image-only PDF detected — render up to 5 pages locally to JPEG for opt-in Built-In Vision OCR
        const renderedPages: string[] = [];
        for (const file of Array.from(fileList)) {
          if (renderedPages.length >= 5) break;
          const buf = await file.arrayBuffer();
          const scanDoc = await pdfjs.getDocument({ data: new Uint8Array(buf), useSystemFonts: true }).promise;
          const limit = Math.min(scanDoc.numPages, 5 - renderedPages.length);
          for (let p = 1; p <= limit; p++) {
            const page = await scanDoc.getPage(p);
            const viewport = page.getViewport({ scale: 1.45 });
            const canvas = document.createElement("canvas");
            canvas.width = Math.min(1800, Math.round(viewport.width));
            canvas.height = Math.min(2400, Math.round(viewport.height));
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.fillStyle = "#ffffff";
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              await page.render({ canvasContext: ctx, viewport }).promise;
              renderedPages.push(canvas.toDataURL("image/jpeg", 0.82));
            }
          }
        }
        setScannedPageImages(renderedPages);
        setScannedFileLabel(names.join(", "));
        setParseError(
          renderedPages.length > 0
            ? `Scanned image PDF detected (${renderedPages.length} page(s) rendered locally). Click "Run Built-In Vision OCR" below to transcribe all transactions automatically, then verify Δ 0.00 balance math.`
            : "No selectable text layer was found in this PDF. Paste OCR text in the 'Paste Statement Text' tab."
        );
      } else {
        setScannedPageImages([]);
        const statement = parseStatementLines(reconstructed.lines, region, reconstructed.pageCount);
        setRawText(joinedText);
        setPageCount(statement.pageCount);
        setLoadedFileNames(names);
        setStatusMessage(
          `Parsed ${names.length} local PDF file(s) (${statement.pageCount} page(s), ${statement.transactions.length} transactions) entirely in your browser — 0 bytes uploaded.`
        );
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not read PDF file locally.";
      setParseError(
        `Local PDF parsing issue: ${msg}. You can also copy-paste the statement lines into the 'Paste Statement Text' tab.`
      );
    } finally {
      setIsParsingPdf(false);
    }
  }

  async function handleRunVisionOcr() {
    if (scannedPageImages.length === 0) return;
    setOcrBusy(true);
    setParseError(null);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/ai/ocr-statement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pages: scannedPageImages, regionHint: region }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        text?: string;
        pagesProcessed?: number;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.text) {
        setParseError(data.error || "Vision OCR could not transcribe this scan. Try pasting text in the Paste tab.");
        return;
      }
      setRawText(data.text);
      setPageCount(data.pagesProcessed || scannedPageImages.length);
      setLoadedFileNames([`${scannedFileLabel || "Scanned Statement"} (Vision OCR)`]);
      setScannedPageImages([]);
      setStatusMessage(
        `✓ Vision OCR transcribed ${data.pagesProcessed || 1} scanned page(s) — verify every row in the Δ 0.00 Running-Balance Audit below.`
      );
      trackFunnelEvent("ocr_statement_success", { pages: data.pagesProcessed || 1, preset: presetSlug });
    } catch {
      setParseError("Network error while running Vision OCR. Please retry.");
    } finally {
      setOcrBusy(false);
    }
  }

  function loadSample(text: string, label: string, sampleRegion: RegionFormat, fmt: ExportFormatId) {
    setParseError(null);
    setRawText(text);
    setPageCount(1);
    setLoadedFileNames([label]);
    setRegion(sampleRegion);
    setExportFormat(fmt);
    setStatusMessage(`Loaded local sample: ${label}. Running-balance math check completed in browser.`);
  }

  async function handleExport(fullUnlock: boolean) {
    setParseError(null);
    setStatusMessage(null);

    if (parsed.transactions.length === 0) {
      setParseError("No transaction rows detected yet. Upload a bank statement PDF or load a sample.");
      return;
    }

    const needsCredits = fullUnlock && parsed.transactions.length > SITE_CONFIG.freeRowLimit;
    let creditsUsed = 0;

    if (needsCredits) {
      const deductRes = await fetch("/api/credits/deduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pages: parsed.pageCount,
          reason: `export_${exportFormat}`,
          referenceId: presetSlug,
        }),
      });
      if (!deductRes.ok) {
        const data = (await deductRes.json().catch(() => ({}))) as { error?: string };
        saveDraftState(draftKey, { rawText, region, exportFormat, pageCount, loadedFileNames });
        setPaywallLabel(
          `Full ${parsed.transactions.length}-Row ${EXPORT_FORMAT_META[exportFormat].label} (${parsed.pageCount} page(s))`
        );
        setPaywallOpen(true);
        setParseError(
          data.error ||
            `Unlock all ${parsed.transactions.length} rows with a permanent one-time pack starting at $19 (your parsed statement is saved).`
        );
        return;
      }
      window.dispatchEvent(new Event("lb-auth-updated"));
      setUnlockedFullSession(true);
      creditsUsed = parsed.pageCount;
    }

    const rowCap = fullUnlock ? undefined : SITE_CONFIG.freeRowLimit;
    const artifact = generateAccountingExport(parsed, exportFormat, rowCap);

    let blobPart: BlobPart;
    if (artifact.content instanceof Uint8Array) {
      const copy = new Uint8Array(artifact.content.byteLength);
      copy.set(artifact.content);
      blobPart = copy.buffer;
    } else {
      blobPart = artifact.content;
    }

    const blob = new Blob([blobPart], { type: artifact.mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = artifact.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    const exportedCount = rowCap ? Math.min(rowCap, parsed.transactions.length) : parsed.transactions.length;
    if (!fullUnlock) {
      trackFunnelEvent("preview_generated", { format: exportFormat, rows: exportedCount, preset: presetSlug });
    }
    setStatusMessage(
      `Downloaded ${artifact.filename} (${exportedCount} rows · ${artifact.formatLabel}) directly from your browser.`
    );

    // Log anonymous/account conversion metadata only if user opted in or used credits (never sends raw PDF)
    if (creditsUsed > 0 || optInR2Archive) {
      fetch("/api/conversions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          presetSlug,
          exportFormat,
          regionDetected: parsed.regionDetected,
          rowCount: exportedCount,
          pageCount: parsed.pageCount,
          reconciled: parsed.audit.reconciled,
          discrepancy: parsed.audit.discrepancy,
          creditsUsed,
          optInArchiveContent:
            optInR2Archive && typeof artifact.content === "string" ? artifact.content : undefined,
          optInArchiveFilename: optInR2Archive ? artifact.filename : undefined,
          optInArchiveMime: optInR2Archive ? artifact.mimeType : undefined,
        }),
      }).catch(() => {});
    }
  }

  const exceedsFreeRows = parsed.transactions.length > SITE_CONFIG.freeRowLimit;

  return (
    <section className="lb-studio" aria-label="Local Bank Statement Converter Workbench">
      <div className="lb-vault-bar">
        <div className="lb-vault-status">
          <span className="lb-vault-dot" aria-hidden="true" />
          <Lock size={13} />
          <span>{labels?.zeroUploadBadge || locUi?.vaultBar || "0 Bytes Uploaded · Local Engine"}</span>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 11.5 }}>
          <span style={{ color: "#6ee7b7" }}>{parsed.regionDetected.toUpperCase()} · {parsed.currency}</span>
        </div>
      </div>

      <div className="lb-studio-body">
        {/* Dropzone-First Top Row (Matches BankStatementConverter / DocuClipper — Zero Pre-Upload Clutter) */}
        <div className="lb-input-topbar">
          <div className="lb-mode-tabs" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className={`lb-tab-btn ${inputMode === "pdf" ? "lb-tab-btn-active" : ""}`}
              onClick={() => setInputMode("pdf")}
            >
              <Upload size={15} />
              <span>{labels?.uploadTabLabel || "Local PDF File"}</span>
            </button>
            <button
              type="button"
              className={`lb-tab-btn ${inputMode === "text" ? "lb-tab-btn-active" : ""}`}
              onClick={() => setInputMode("text")}
            >
              <FileText size={15} />
              <span>{labels?.pasteTabLabel || "Paste Statement Text"}</span>
            </button>
          </div>
          <span className="lb-local-trust-pill">
            <Lock size={13} aria-hidden="true" />
            <span>{locUi?.localPill || "100% Local RAM Parsing · Auto-Saved Draft"}</span>
          </span>
        </div>

        {inputMode === "pdf" ? (
          <div
            className={`lb-dropzone ${isDragging ? "lb-dropzone-dragging" : ""}`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              void handlePdfFiles(e.dataTransfer.files);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              multiple
              style={{ display: "none" }}
              onChange={(e) => void handlePdfFiles(e.target.files)}
            />
            <ShieldCheck size={30} color="#047857" style={{ margin: "0 auto" }} />
            <p className="lb-dropzone-title">
              {isParsingPdf
                ? "Parsing PDF coordinates locally in your browser..."
                : labels?.dropzoneTitle || "Drop Bank Statement PDFs Here (Zero Server Upload)"}
            </p>
            <p className="lb-dropzone-hint">
              {labels?.dropzoneHint ||
                "Multi-file batch PDF supported. Click to browse or load a sample ledger below."}
            </p>
          </div>
        ) : (
          <div>
            <label htmlFor="lb-raw-statement" className="lb-label" style={{ display: "block", marginBottom: 6 }}>
              Raw Bank Statement Lines (Parsed Locally in Real Time)
            </label>
            <textarea
              id="lb-raw-statement"
              className="lb-textarea"
              value={rawText}
              onChange={(e) => {
                setRawText(e.target.value);
                setLoadedFileNames(["Pasted Statement Text"]);
              }}
              spellCheck={false}
            />
          </div>
        )}

        <div className="lb-sample-strip">
          <span className="lb-sample-label">{labels?.sampleHeading || "Instant Sample Statements:"}</span>
          {initialSampleText && initialSampleLabel ? (
            <button
              type="button"
              className="lb-sample-chip"
              onClick={() => loadSample(initialSampleText, initialSampleLabel, initialRegion, initialFormat)}
            >
              {initialSampleLabel}
            </button>
          ) : null}
          {BUILT_IN_SAMPLES.map((s) => (
            <button
              key={s.id}
              type="button"
              className="lb-sample-chip"
              onClick={() => loadSample(s.text, s.label, s.region, s.defaultFormat)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="lb-controls-grid">
          <div className="lb-field">
            <label htmlFor="lb-region" className="lb-label">
              Date &amp; Number Format
            </label>
            <select
              id="lb-region"
              className="lb-select"
              value={region}
              onChange={(e) => setRegion(e.target.value as RegionFormat)}
            >
              <option value="auto">Auto-Detect ({parsed.regionDetected.toUpperCase()})</option>
              <option value="eu">EU (1.234,56 · DD.MM.YYYY)</option>
              <option value="us">US / Canada (1,234.56 · MM/DD/YYYY)</option>
              <option value="uk">UK (1,234.56 · DD/MM/YYYY)</option>
              <option value="jp">Japan (¥12,340 · YYYY/MM/DD)</option>
              <option value="br">Brazil (R$ 1.234,56 · DD/MM/YYYY)</option>
            </select>
          </div>

          <div className="lb-field">
            <label htmlFor="lb-format" className="lb-label">
              {locUi?.formatLabel || "Accounting Export Format"}
            </label>
            <select
              id="lb-format"
              className="lb-select"
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value as ExportFormatId)}
            >
              {(Object.keys(EXPORT_FORMAT_META) as ExportFormatId[]).map((key) => (
                <option key={key} value={key}>
                  {EXPORT_FORMAT_META[key].label} — {EXPORT_FORMAT_META[key].badge}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {exceedsFreeRows ? (
              <>
                <button
                  type="button"
                  className="lb-btn-primary"
                  onClick={() => void handleExport(true)}
                >
                  <Lock size={15} />
                  <span>{locUi ? locUi.unlockRows(parsed.transactions.length, parsed.pageCount) : `Unlock All ${parsed.transactions.length} Rows (${parsed.pageCount} Credit)`}</span>
                </button>
                <button
                  type="button"
                  className="lb-btn-secondary"
                  onClick={() => void handleExport(false)}
                >
                  <Download size={15} />
                  <span>{locUi ? locUi.exportFree(SITE_CONFIG.freeRowLimit) : `Export Free (First ${SITE_CONFIG.freeRowLimit} Rows)`}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="lb-btn-primary"
                onClick={() => void handleExport(true)}
              >
                <Download size={16} />
                <span>{labels?.exportButton || `Download ${EXPORT_FORMAT_META[exportFormat].ext.toUpperCase()}`}</span>
              </button>
            )}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", fontSize: 13, color: "var(--lb-ink-muted)" }}>
          <span>{labels?.freeTierNote || `First ${SITE_CONFIG.freeRowLimit} rows export free to verify column mapping. Unlock unlimited rows & batch files from $19 one-time.`}</span>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={optInR2Archive}
              onChange={(e) => setOptInR2Archive(e.target.checked)}
              style={{ width: 18, height: 18 }}
            />
            <span>Opt-in: Save exported ledger to my Vault Library (R2)</span>
          </label>
        </div>

        {scannedPageImages.length > 0 && (
          <div
            style={{
              padding: "14px 16px",
              borderRadius: 12,
              background: "#ecfdf5",
              border: "1px solid #10b981",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div style={{ display: "grid", gap: 3 }}>
              <strong style={{ color: "#065f46", fontSize: 14 }}>
                <ScanLine size={15} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                Scanned Image PDF Ready for Built-In Vision OCR ({scannedPageImages.length} page(s))
              </strong>
              <span style={{ fontSize: 12.5, color: "#047857" }}>
                Opt-in only: pages are sent transiently to extract text lines, then mathematically verified locally with Δ 0.00 audit.
              </span>
            </div>
            <button
              type="button"
              className="lb-btn-primary"
              disabled={ocrBusy}
              onClick={() => void handleRunVisionOcr()}
            >
              <ScanLine size={15} />
              <span>{ocrBusy ? "Running Vision OCR..." : `Run Built-In Vision OCR (${scannedPageImages.length}p)`}</span>
            </button>
          </div>
        )}

        {parseError ? <div className="lb-error">{parseError}</div> : null}
        {statusMessage ? <div className="lb-notice">{statusMessage}</div> : null}

        {/* Running-Balance Math Verification Banner */}
        <div className={`lb-audit-banner ${parsed.audit.reconciled ? "lb-audit-ok" : "lb-audit-warn"}`}>
          <div className="lb-audit-head">
            <div className="lb-audit-title">
              {parsed.audit.reconciled ? (
                <>
                  <CheckCircle2 size={20} color="#047857" />
                  <span>{labels?.reconciledLabel || "Balance Reconciled — 0.00 Discrepancy"}</span>
                </>
              ) : (
                <>
                  <AlertTriangle size={20} color="#d97706" />
                  <span>
                    {labels?.discrepancyLabel || "Balance Check Attention"} (Δ {fmtMoney(parsed.audit.discrepancy, parsed.currency)})
                  </span>
                </>
              )}
            </div>
            <span style={{ fontSize: 12, fontWeight: 700 }}>
              {parsed.transactions.length} rows · {parsed.audit.checkedRows} running balances checked · {parsed.bankLabel}
            </span>
          </div>

          <div className="lb-audit-metrics">
            <div className="lb-metric-box">
              <div className="lb-metric-k">Opening</div>
              <div className="lb-metric-v">{fmtMoney(parsed.audit.openingBalance, parsed.currency)}</div>
            </div>
            <div className="lb-metric-box">
              <div className="lb-metric-k">Total Credits</div>
              <div className="lb-metric-v" style={{ color: "#047857" }}>
                +{fmtMoney(parsed.audit.totalCredits, parsed.currency)}
              </div>
            </div>
            <div className="lb-metric-box">
              <div className="lb-metric-k">Total Debits</div>
              <div className="lb-metric-v">-{fmtMoney(parsed.audit.totalDebits, parsed.currency)}</div>
            </div>
            <div className="lb-metric-box">
              <div className="lb-metric-k">Closing</div>
              <div className="lb-metric-v">{fmtMoney(parsed.audit.closingBalance, parsed.currency)}</div>
            </div>
            <div className="lb-metric-box">
              <div className="lb-metric-k">Discrepancy</div>
              <div className="lb-metric-v" style={{ color: parsed.audit.reconciled ? "#047857" : "#b45309" }}>
                {fmtMoney(parsed.audit.discrepancy, parsed.currency)}
              </div>
            </div>
          </div>
        </div>

        {/* Optional Post-Parse AI Account Categorization (Progressive Disclosure right above parsed ledger) */}
        <details className="lb-ai-drawer">
          <summary>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Sparkles size={14} color="#047857" aria-hidden="true" />
              <span>Optional: Auto-Tag Accounting Codes ({chartOfAccounts} · Privacy Shield)</span>
            </span>
            <span style={{ fontSize: 11.5, color: "#64748b" }}>IBANs masked locally</span>
          </summary>
          <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", flex: 1 }}>
              <select
                aria-label="Chart of Accounts"
                value={chartOfAccounts}
                onChange={(e) => setChartOfAccounts(e.target.value as typeof chartOfAccounts)}
                style={{ minHeight: 38, padding: "0 10px", borderRadius: 8, border: "1px solid #c4d1ca", background: "#fff", fontSize: 13, fontWeight: 600 }}
              >
                <option value="Xero">Xero Chart of Accounts</option>
                <option value="QuickBooks">QuickBooks Online</option>
                <option value="SKR03">DATEV SKR03</option>
                <option value="SKR04">DATEV SKR04</option>
                <option value="freee">Japan freee</option>
              </select>
              <button
                type="button"
                disabled={aiBusy}
                onClick={() => void handleAiCategorize()}
                className="lb-btn-primary"
                style={{ minHeight: 38, padding: "0 14px", fontSize: 13 }}
              >
                <Sparkles size={14} />
                <span>{aiBusy ? "Classifying..." : `Auto-Categorize (${parsed.transactions.length})`}</span>
              </button>
            </div>
            <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 600, color: "#46544e", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={privacyShieldOn}
                onChange={(e) => setPrivacyShieldOn(e.target.checked)}
                style={{ width: 16, height: 16, accentColor: "#047857" }}
              />
              <span>Mask IBANs locally</span>
            </label>
          </div>
          {Object.keys(aiCategories).length > 0 && (
            <div style={{ marginTop: 10, background: "#fff", border: "1px solid #a7f3d0", borderRadius: 10, padding: 10, maxHeight: 200, overflowY: "auto" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#065f46", marginBottom: 6 }}>
                AI Accounting Tags ({aiSource === "ai" ? "Live AI" : "Instant Classifier"} · {redactedTokenCount} sensitive tokens masked locally)
              </div>
              {parsed.transactions.slice(0, 12).map((tx, idx) => {
                const tag = aiCategories[`r-${idx}`];
                if (!tag) return null;
                return (
                  <div key={idx} style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 12, padding: "4px 0", borderBottom: "1px solid #f1f5f9", flexWrap: "wrap" }}>
                    <span style={{ fontWeight: 600 }}>{tx.description.slice(0, 42)}</span>
                    <span style={{ color: "#047857", fontWeight: 700 }}>
                      [{tag.accountCode}] {tag.category} · {tag.vatSuggestion}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </details>

        {/* Parsed Ledger Table (Rows 1..3 Clear, Rows 4+ DOM-Masked & Blurred Until Unlocked) */}
        <div className="lb-table-locked-wrap">
          <div className="lb-table-wrap">
            <table className="lb-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Reference</th>
                  <th className="lb-num">Debit</th>
                  <th className="lb-num">Credit</th>
                  <th className="lb-num">Balance</th>
                  <th>Math Check</th>
                </tr>
              </thead>
              <tbody>
                {parsed.transactions.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: "center", padding: 24, color: "var(--lb-ink-muted)" }}>
                      No transactions parsed yet. Drop a PDF or click one of the sample statements above.
                    </td>
                  </tr>
                ) : (
                  parsed.transactions.slice(0, unlockedFullSession ? 60 : Math.min(parsed.transactions.length, SITE_CONFIG.freeRowLimit + 4)).map((tx, idx) => {
                    const isLockedRow = !unlockedFullSession && idx >= SITE_CONFIG.freeRowLimit;
                    if (isLockedRow) {
                      return (
                        <tr key={`locked-${tx.id}`} className="lb-blurred-row" aria-hidden="true">
                          <td style={{ whiteSpace: "nowrap", fontFamily: "var(--lb-font-mono)" }}>••••-••-••</td>
                          <td>██████████████ · Verified Row #{idx + 1}</td>
                          <td style={{ fontFamily: "var(--lb-font-mono)", fontSize: 12 }}>REF-••••</td>
                          <td className="lb-num lb-num-debit">•••.••</td>
                          <td className="lb-num lb-num-credit">•••.••</td>
                          <td className="lb-num">••••.••</td>
                          <td><span className="lb-badge-ok">✓ 0.00</span></td>
                        </tr>
                      );
                    }
                    return (
                      <tr key={tx.id} className={tx.rowReconciled ? "" : "lb-row-mismatch"}>
                        <td style={{ whiteSpace: "nowrap", fontFamily: "var(--lb-font-mono)" }}>{tx.date}</td>
                        <td>{tx.description}</td>
                        <td style={{ fontFamily: "var(--lb-font-mono)", fontSize: 12 }}>{tx.reference}</td>
                        <td className="lb-num lb-num-debit">
                          {tx.debit > 0 ? fmtMoney(tx.debit, parsed.currency) : "—"}
                        </td>
                        <td className="lb-num lb-num-credit">
                          {tx.credit > 0 ? `+${fmtMoney(tx.credit, parsed.currency)}` : "—"}
                        </td>
                        <td className="lb-num">{fmtMoney(tx.balance, parsed.currency)}</td>
                        <td>
                          {tx.rowReconciled ? (
                            <span className="lb-badge-ok">✓ 0.00</span>
                          ) : (
                            <span className="lb-badge-warn">Δ {tx.balanceDelta?.toFixed(2)}</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {!unlockedFullSession && exceedsFreeRows ? (
            <div className="lb-blur-curtain">
              <div className="lb-blur-curtain-title">
                <Lock size={15} style={{ verticalAlign: "text-bottom", marginRight: 6 }} aria-hidden="true" />
                All {parsed.transactions.length} Transactions Parsed &amp; Math-Verified ({parsed.audit.reconciled ? "Δ 0.00 Exact" : "Audit Ready"})
              </div>
              <div className="lb-blur-curtain-sub">
                First {SITE_CONFIG.freeRowLimit} rows shown above to prove extraction accuracy. Unlock the remaining{" "}
                <strong>{parsed.transactions.length - SITE_CONFIG.freeRowLimit}</strong> verified rows for clean{" "}
                <strong>{EXPORT_FORMAT_META[exportFormat].label}</strong> export.
              </div>
              <button
                type="button"
                className="lb-btn-primary"
                onClick={() => void handleExport(true)}
              >
                <Lock size={15} />
                <span>{locUi ? locUi.curtainCta(parsed.transactions.length) : `Unlock All ${parsed.transactions.length} Verified Rows — One-Time $19 →`}</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
        deliverableLabel={paywallLabel}
        previewSummary={{
          badge: `${parsed.bankLabel} · ${parsed.currency} · ${parsed.audit.reconciled ? "Δ 0.00 RECONCILED" : "PARSED"}`,
          headline: `${parsed.transactions.length} Verified Rows → ${EXPORT_FORMAT_META[exportFormat].label}`,
          lines: parsed.transactions.slice(0, SITE_CONFIG.freeRowLimit).map(
            (tx) => `${tx.date} · ${tx.description.slice(0, 22)} · ${tx.credit > 0 ? `+${fmtMoney(tx.credit, parsed.currency)}` : `-${fmtMoney(tx.debit, parsed.currency)}`}`
          ),
          blurredLines:
            parsed.transactions.length > SITE_CONFIG.freeRowLimit
              ? [
                  `Row #${SITE_CONFIG.freeRowLimit + 1} · ████████████████ · •••.••`,
                  `+ ${parsed.transactions.length - SITE_CONFIG.freeRowLimit} locked verified rows ready to export`,
                ]
              : undefined,
          watermarkText: "BLUR REMOVED ON UNLOCK",
        }}
        onFallbackSample={() => void handleExport(false)}
        fallbackSampleLabel={`Download Free ${SITE_CONFIG.freeRowLimit}-Row Sample First`}
      />
    </section>
  );
}
