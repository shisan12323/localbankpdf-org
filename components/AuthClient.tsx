"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, ShieldCheck, UserPlus } from "lucide-react";

export function AuthClient() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submitAuth(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, displayName }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Authentication failed.");
        return;
      }
      router.push("/library");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function startGuest() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/guest", { method: "POST" });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not create guest vault.");
        return;
      }
      router.push("/library");
      router.refresh();
    } catch {
      setError("Network error while creating guest session.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="lb-grid-2">
      <div className="lb-card">
        <div className="lb-mode-tabs" style={{ marginBottom: 16 }}>
          <button
            type="button"
            className={`lb-tab-btn ${mode === "login" ? "lb-tab-btn-active" : ""}`}
            onClick={() => setMode("login")}
          >
            <KeyRound size={15} />
            <span>Sign In</span>
          </button>
          <button
            type="button"
            className={`lb-tab-btn ${mode === "register" ? "lb-tab-btn-active" : ""}`}
            onClick={() => setMode("register")}
          >
            <UserPlus size={15} />
            <span>Create Account (+2 Free Credits)</span>
          </button>
        </div>

        {error ? <div className="lb-error" style={{ marginBottom: 14 }}>{error}</div> : null}

        <form onSubmit={submitAuth} style={{ display: "grid", gap: 12 }}>
          {mode === "register" ? (
            <div className="lb-field">
              <label htmlFor="lb-name" className="lb-label">Name</label>
              <input
                id="lb-name"
                className="lb-input"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Bookkeeper or Firm Name"
              />
            </div>
          ) : null}

          <div className="lb-field">
            <label htmlFor="lb-email" className="lb-label">Work Email</label>
            <input
              id="lb-email"
              className="lb-input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@accounting-firm.org"
            />
          </div>

          <div className="lb-field">
            <label htmlFor="lb-pass" className="lb-label">Password (8+ characters)</label>
            <input
              id="lb-pass"
              className="lb-input"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="lb-btn-primary" disabled={busy}>
            <span>{busy ? "Processing..." : mode === "login" ? "Sign In to Vault" : "Create Vault Account"}</span>
          </button>
        </form>
      </div>

      <div className="lb-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <ShieldCheck size={24} color="#047857" />
          <h2 style={{ margin: 0 }}>Instant Guest Vault</h2>
        </div>
        <p>
          Need to convert statements right now without sharing an email address? Launch an
          instant cookie-bound Guest Vault with <strong>2 free trial page credits</strong>.
        </p>
        <p>
          All PDF parsing still runs 100% locally in your browser. Credits only track full-length
          page unlocks and optional R2 export archives.
        </p>
        <div style={{ marginTop: "auto" }}>
          <button
            type="button"
            className="lb-btn-secondary"
            style={{ width: "100%" }}
            disabled={busy}
            onClick={() => void startGuest()}
          >
            <span>Start Instant Guest Vault (+2 Free Credits)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
