import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="lb-container lb-section">
      <div className="lb-card" style={{ maxWidth: 640, margin: "24px auto", textAlign: "center", display: "grid", gap: 14 }}>
        <h1 className="lb-h1" style={{ margin: 0 }}>404 — Page Not Found</h1>
        <p>
          The requested bank statement converter or page could not be found on LocalBankPDF.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          <Link href="/" className="lb-btn-primary">Open Local Converter</Link>
          <Link href="/#converters" className="lb-btn-secondary">Browse 28 Bank Presets</Link>
        </div>
      </div>
    </div>
  );
}
