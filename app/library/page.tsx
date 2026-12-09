import type { Metadata } from "next";
import { LibraryClient } from "@/components/LibraryClient";

export const metadata: Metadata = {
  title: "Vault Library — LocalBankPDF",
  description: "Manage your LocalBankPDF page credits, conversion audit log, and optional R2 ledger archives.",
  robots: { index: false, follow: false },
};

export default function LibraryPage() {
  return (
    <div className="lb-container lb-section">
      <h1 className="lb-h1">Vault Library</h1>
      <p className="lb-lead">
        Review your remaining page credits, conversion reconciliation logs, and opted-in exported files.
      </p>
      <LibraryClient />
    </div>
  );
}
