"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, ShieldCheck } from "lucide-react";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { useAuth } from "@/components/AuthProvider";
import { WorkspaceShell } from "@/components/WorkspaceShell";

type AdminUser = { uid: string; email: string; displayName: string; disabled: boolean; admin: boolean };
type Overview = { counts: { profiles: number; conversations: number; files: number; savedResults: number }; tools: { id: string; name: string; category: string; status: string; route: string }[] };

export function AdminWorkspace() {
  const { user } = useAuth();
  const [overview, setOverview] = useState<Overview | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [pageToken, setPageToken] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState("");

  const load = useCallback(async (nextPageToken?: string) => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const headers = { authorization: `Bearer ${token}` };
      const query = nextPageToken ? `?pageToken=${encodeURIComponent(nextPageToken)}` : "";
      const [overviewResponse, usersResponse] = await Promise.all([
        fetch("/api/admin/overview", { headers }),
        fetch(`/api/admin/users${query}`, { headers }),
      ]);
      const overviewPayload = await overviewResponse.json() as Overview & { error?: string };
      const usersPayload = await usersResponse.json() as { users?: AdminUser[]; nextPageToken?: string | null; error?: string };
      if (!overviewResponse.ok) throw new Error(overviewPayload.error || "Administrator access is required.");
      if (!usersResponse.ok) throw new Error(usersPayload.error || "User accounts could not be loaded.");
      setOverview(overviewPayload);
      setUsers((current) => nextPageToken ? [...current, ...(usersPayload.users || [])] : usersPayload.users || []);
      setPageToken(usersPayload.nextPageToken || null);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The admin workspace could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    const task = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(task);
  }, [load]);

  async function setDisabled(target: AdminUser) {
    if (!user || updating) return;
    setUpdating(target.uid);
    setError("");
    try {
      const token = await user.getIdToken();
      const response = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
        body: JSON.stringify({ uid: target.uid, disabled: !target.disabled }),
      });
      const payload = await response.json() as { disabled?: boolean; error?: string };
      if (!response.ok) throw new Error(payload.error || "Account status could not be changed.");
      setUsers((current) => current.map((item) => item.uid === target.uid ? { ...item, disabled: Boolean(payload.disabled) } : item));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Account status could not be changed.");
    } finally {
      setUpdating("");
    }
  }

  return <WorkspaceShell>
    <div className="workspace-top"><div><h1>Admin dashboard</h1><p>Server-authorized account management and platform overview.</p></div><button className="button button-secondary" type="button" onClick={() => { setError(""); setLoading(true); void load(); }} disabled={loading}><RefreshCw size={14} />Refresh</button></div>
    {error && <ErrorMessage message={error} />}
    {loading && !overview ? <Loading label="Verifying administrator access" /> : overview ? <>
      <div className="stat-grid"><div className="workspace-card stat-card"><span>User profiles</span><strong>{overview.counts.profiles}</strong></div><div className="workspace-card stat-card"><span>Conversations</span><strong>{overview.counts.conversations}</strong></div><div className="workspace-card stat-card"><span>Files</span><strong>{overview.counts.files}</strong></div><div className="workspace-card stat-card"><span>Saved results</span><strong>{overview.counts.savedResults}</strong></div></div>
      <section className="admin-section"><div className="section-heading"><div><h2>Users</h2><p>Disable or re-enable Firebase accounts. Administrator accounts are protected.</p></div></div><div className="workspace-card admin-list">{users.map((account) => <div className="admin-row" key={account.uid}><div><strong>{account.displayName || account.email || account.uid}</strong><span>{account.email || account.uid}{account.admin ? " · Admin" : account.disabled ? " · Disabled" : ""}</span></div>{account.admin ? <span className="inline-note"><ShieldCheck size={13} />Protected</span> : <button className="button button-secondary" type="button" disabled={Boolean(updating)} onClick={() => void setDisabled(account)}>{updating === account.uid ? "Saving…" : account.disabled ? "Re-enable" : "Disable"}</button>}</div>)}{pageToken && <button className="button button-secondary" type="button" onClick={() => { setError(""); setLoading(true); void load(pageToken); }} disabled={loading}>Load more users</button>}</div></section>
      <section className="admin-section"><div className="section-heading"><div><h2>Tool catalog</h2><p>Current code-defined availability. Dynamic tool switches are not configured.</p></div></div><div className="workspace-card admin-list">{overview.tools.map((tool) => <div className="admin-row" key={tool.id}><div><strong>{tool.name}</strong><span>{tool.category} · {tool.route}</span></div><span className={`run-status ${tool.status === "active" ? "completed" : ""}`}>{tool.status}</span></div>)}</div></section>
    </> : null}
  </WorkspaceShell>;
}
