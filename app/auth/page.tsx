import type { Metadata } from "next";
import { AuthClient } from "@/components/AuthClient";

export const metadata: Metadata = {
  title: "Vault Sign In — LocalBankPDF",
  description: "Sign in to LocalBankPDF or launch an Instant Guest Vault to store permanent one-time page credits.",
  robots: { index: false, follow: false },
};

export default function AuthPage() {
  return (
    <div className="lb-container lb-section">
      <h1 className="lb-h1">Vault Access</h1>
      <p className="lb-lead">
        Create a free account or start an Instant Guest Vault to sync your permanent page credits across devices.
        Your native bank PDFs always stay 100% local in your browser.
      </p>
      <AuthClient />
    </div>
  );
}
