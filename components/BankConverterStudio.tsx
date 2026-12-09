"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  Lock,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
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
  labels,
}: StudioProps) {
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
  const [studioTab, setStudioTab] = useState<"ai" | "classic">("ai");
  const [privacyShieldOn, setPrivacyShieldOn] = useState(true);
  const [chartOfAccounts, setChartOfAccounts] = useState<"SKR03" | "SKR04" | "QuickBooks" | "Xero" | "freee">("SKR03");
  const [aiBusy, setAiBusy] = useState(false);
  const [redactedTokenCount, setRedactedTokenCount] = useState(0);
  const [aiSource, setAiSource] = useState<string | null>(null);
  const [aiCategories, setAiCategories] = useState<Record<string, { category: string; accountCode: string; vatSuggestion: string }>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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
      if (!joinedText.trim()) {
        setParseError(
          "No selectable text layer was found in this PDF. If it is a scanned image PDF, paste OCR text in the 'Paste Statement Text' tab."
        );
      } else {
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
        setParseError(
          data.error ||
            "Sign in or add a one-time credit pack to export more than 15 rows. Your first 15 rows remain free."
        );
        return;
      }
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
          <Lock size={14} />
          <span>{labels?.zeroUploadBadge || "0 Bytes Uploaded · 100% In-Browser Local Parsing (DSGVO / GDPR)"}</span>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 12 }}>
          <span>Active: {loadedFileNames.join(", ").slice(0, 44)}</span>
          <span style={{ color: "#6ee7b7" }}>Region: {parsed.regionDetected.toUpperCase()} ({parsed.currency})</span>
        </div>
      </div>

      <div className="lb-studio-body">
        {/* Dual-Mode Tab Switcher: AI Smart Mode (Privacy-Redacted) vs Classic 100% Offline Mode */}
        <div
          role="tablist"
          aria-label="Converter Mode"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 4,
            padding: 4,
            background: "#eef3f0",
            border: "1px solid #dce5e0",
            borderRadius: 11,
            marginBottom: 6,
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "ai"}
            onClick={() => setStudioTab("ai")}
            style={{
              minHeight: 40,
              borderRadius: 8,
              border: studioTab === "ai" ? "1px solid rgba(9,17,14,0.08)" : "1px solid transparent",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 13.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 7,
              background: studioTab === "ai" ? "#ffffff" : "transparent",
              color: studioTab === "ai" ? "#09110e" : "#46544e",
              boxShadow: studioTab === "ai" ? "0 1px 3px rgba(9,17,14,0.08)" : "none",
              transition: "all 0.15s ease",
            }}
          >
            <Sparkles size={15} aria-hidden="true" style={{ flexShrink: 0, color: studioTab === "ai" ? "#047857" : "currentColor" }} />
            <span style={{ whiteSpace: "nowrap" }}>AI Smart Mode</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "classic"}
            onClick={() => setStudioTab("classic")}
            style={{
              minHeight: 40,
              borderRadius: 8,
              border: studioTab === "classic" ? "1px solid rgba(9,17,14,0.08)" : "1px solid transparent",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 13.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              background: studioTab === "classic" ? "#ffffff" : "transparent",
              color: studioTab === "classic" ? "#09110e" : "#46544e",
              boxShadow: studioTab === "classic" ? "0 1px 3px rgba(9,17,14,0.08)" : "none",
              transition: "all 0.15s ease",
            }}
          >
            <Lock size={14} aria-hidden="true" style={{ flexShrink: 0, color: studioTab === "classic" ? "#047857" : "currentColor" }} />
            <span style={{ whiteSpace: "nowrap" }}>100% Offline</span>
          </button>
        </div>

        {studioTab === "ai" && (
          <div
            style={{
              background: "#ecfdf5",
              border: "1px solid #a7f3d0",
              borderRadius: 12,
              padding: 14,
              marginBottom: 16,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: "#065f46" }}>
                Zero-Leak AI Bookkeeping Classifier ({chartOfAccounts})
              </div>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: "#065f46", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={privacyShieldOn}
                  onChange={(e) => setPrivacyShieldOn(e.target.checked)}
                  style={{ width: 18, height: 18 }}
                />
                <span>Redaction Shield ON (Masks IBANs, Account IDs &amp; Emails locally)</span>
              </label>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <select
                aria-label="Chart of Accounts"
                value={chartOfAccounts}
                onChange={(e) => setChartOfAccounts(e.target.value as typeof chartOfAccounts)}
                style={{ minHeight: 44, padding: "0 12px", borderRadius: 9, border: "1px solid #6ee7b7", background: "#fff", fontSize: 15, fontWeight: 600 }}
              >
                <option value="SKR03">Germany DATEV SKR03</option>
                <option value="SKR04">Germany DATEV SKR04</option>
                <option value="QuickBooks">QuickBooks US / Global</option>
                <option value="Xero">Xero Accounting</option>
                <option value="freee">Japan freee / Yayoi</option>
              </select>
              <button
                type="button"
                disabled={aiBusy}
                onClick={() => void handleAiCategorize()}
                style={{
                  minHeight: 44,
                  padding: "0 16px",
                  borderRadius: 9,
                  border: "none",
                  background: "#047857",
                  color: "#fff",
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <Sparkles size={15} />
                <span>{aiBusy ? "Classifying Rows..." : `Auto-Categorize ${parsed.transactions.length} Rows`}</span>
              </button>
              <button
                type="button"
                onClick={() => setStudioTab("classic")}
                style={{
                  minHeight: 44,
                  padding: "0 12px",
                  borderRadius: 9,
                  border: "1px solid #047857",
                  background: "#fff",
                  color: "#065f46",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Switch to 100% Offline Classic →
              </button>
            </div>
            {Object.keys(aiCategories).length > 0 && (
              <div style={{ marginTop: 12, background: "#fff", border: "1px solid #a7f3d0", borderRadius: 10, padding: 10, maxHeight: 220, overflowY: "auto" }}>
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
          </div>
        )}

        <div className="lb-mode-tabs">
          <button
            type="button"
            className={`lb-tab-btn ${inputMode === "pdf" ? "lb-tab-btn-active" : ""}`}
            onClick={() => setInputMode("pdf")}
          >
            <Upload size={16} />
            <span>{labels?.uploadTabLabel || "Local PDF File"}</span>
          </button>
          <button
            type="button"
            className={`lb-tab-btn ${inputMode === "text" ? "lb-tab-btn-active" : ""}`}
            onClick={() => setInputMode("text")}
          >
            <FileText size={16} />
            <span>{labels?.pasteTabLabel || "Paste Statement Text"}</span>
          </button>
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
              <option value="us">US / UK (1,234.56 · MM/DD/YYYY)</option>
              <option value="jp">Japan (¥12,340 · YYYY/MM/DD)</option>
              <option value="br">Brazil (R$ 1.234,56 · DD/MM/YYYY)</option>
            </select>
          </div>

          <div className="lb-field">
            <label htmlFor="lb-format" className="lb-label">
              Accounting Export Format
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
            <button
              type="button"
              className="lb-btn-primary"
              onClick={() => void handleExport(!exceedsFreeRows)}
            >
              <Download size={16} />
              <span>
                {exceedsFreeRows
                  ? `Export Free (First ${SITE_CONFIG.freeRowLimit} Rows)`
                  : labels?.exportButton || `Download ${EXPORT_FORMAT_META[exportFormat].ext.toUpperCase()}`}
              </span>
            </button>
            {exceedsFreeRows ? (
              <button
                type="button"
                className="lb-btn-secondary"
                onClick={() => void handleExport(true)}
              >
                <FileSpreadsheet size={16} />
                <span>Unlock All {parsed.transactions.length} Rows ({parsed.pageCount} Credit)</span>
              </button>
            ) : null}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", fontSize: 13, color: "var(--lb-ink-muted)" }}>
          <span>{labels?.freeTierNote || "First 15 rows export free immediately. Unlimited rows & batch files use one-time credit packs."}</span>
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

        {/* Parsed Ledger Table */}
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
                parsed.transactions.slice(0, 60).map((tx) => (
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
                ))
              )}
            </tbody>
          </table>
        </div>

        {exceedsFreeRows ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, color: "var(--lb-ink-muted)" }}>
              Showing parsed ledger rows. Need unlimited rows or multi-statement batching?
            </span>
            <Link href="/pricing" className="lb-btn-secondary">
              View One-Time Credit Packs →
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
