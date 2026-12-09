"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Download, LogOut, Wallet } from "lucide-react";

interface UserInfo {
  id: string;
  email: string | null;
  displayName: string;
  isGuest: boolean;
  credits: number;
}

interface JobRecord {
  id: string;
  preset_slug: string;
  export_format: string;
  region_detected: string;
  row_count: number;
  page_count: number;
  reconciled: number;
  credits_used: number;
  r2_archive_key: string | null;
  created_at: string;
}

export function LibraryClient() {
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [jobs, setJobs] = useState<JobRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth/me", { cache: "no-store" }).then((r) => r.json()),
      fetch("/api/conversions", { cache: "no-store" }).then((r) => r.json()),
    ])
      .then(([uData, jData]: [{ user?: UserInfo | null }, { jobs?: JobRecord[] }]) => {
        setUser(uData.user ?? null);
        setJobs(jData.jobs ?? []);
      })
      .finally(() => setLoading(false));
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setJobs([]);
    router.refresh();
  }

  if (loading) {
    return <div className="lb-card">Loading Vault Library...</div>;
  }

  if (!user) {
    return (
      <div className="lb-card" style={{ display: "grid", gap: 14 }}>
        <h2>Sign In to Access Your Vault Library</h2>
        <p>
          Your raw PDF bank statements are never uploaded to our servers. Sign in or launch an
          Instant Guest Vault to manage page credits and view optional opted-in R2 export archives.
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/auth" className="lb-btn-primary">Sign In / Guest Vault</Link>
          <Link href="/pricing" className="lb-btn-secondary">View Credit Packs</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div className="lb-card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <div>
          <h2 style={{ margin: "0 0 4px" }}>{user.displayName}</h2>
          <p style={{ margin: 0, fontSize: 14 }}>
            {user.email || "Instant Guest Session"} · Account ID: <code>{user.id}</code>
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span className="lb-credit-pill">
            <Wallet size={15} />
            <span>{user.credits} Page Credits Available</span>
          </span>
          <Link href="/pricing" className="lb-btn-primary">Top Up Credits</Link>
          <button type="button" className="lb-btn-secondary" onClick={() => void logout()}>
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="lb-card">
        <h2 style={{ marginBottom: 12 }}>Logged Conversions &amp; Opt-In R2 Archives</h2>
        {jobs.length === 0 ? (
          <p>
            No logged exports yet. Use the <Link href="/">Local Bank Statement Converter</Link> and
            enable the opt-in archive checkbox if you want exported accounting files stored in your private R2 vault.
          </p>
        ) : (
          <div className="lb-table-wrap">
            <table className="lb-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Preset</th>
                  <th>Format</th>
                  <th>Rows</th>
                  <th>Math Check</th>
                  <th>Credits</th>
                  <th>R2 Archive</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.id}>
                    <td style={{ fontFamily: "var(--lb-font-mono)", fontSize: 12 }}>{j.created_at.slice(0, 19).replace("T", " ")}</td>
                    <td>{j.preset_slug}</td>
                    <td>{j.export_format}</td>
                    <td>{j.row_count}</td>
                    <td>
                      {j.reconciled ? <span className="lb-badge-ok">✓ Reconciled</span> : <span className="lb-badge-warn">Check Δ</span>}
                    </td>
                    <td>{j.credits_used}</td>
                    <td>
                      {j.r2_archive_key ? (
                        <a href={`/api/storage/${j.r2_archive_key}`} className="lb-btn-secondary" style={{ minHeight: 34, padding: "0 10px", fontSize: 12 }}>
                          <Download size={13} /> Download
                        </a>
                      ) : (
                        <span style={{ color: "var(--lb-ink-muted)", fontSize: 12 }}>Local only</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
