"use client";

import { useEffect, useState } from "react";
import { signOut, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { WorkspaceShell } from "@/components/WorkspaceShell";
import { Loading } from "@/components/Loading";
import { useAuth } from "@/components/AuthProvider";
import { auth, db } from "@/lib/firebase";

type UsageData = { planName: string; counts: Record<string, number>; limits: Record<string, number>; date: string };

export function SettingsWorkspace() {
  const { user } = useAuth();
  const router = useRouter();
  const [usage, setUsage] = useState<UsageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [profileName, setProfileName] = useState("");
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!user) return;
      try {
        if (active) setProfileName(user.displayName || "");
        const token = await user.getIdToken();
        const response = await fetch("/api/usage", { headers: { authorization: `Bearer ${token}` } });
        const data = await response.json() as UsageData & { error?: string };
        if (!response.ok) throw new Error(data.error || "Usage information could not be loaded.");
        if (active) setUsage(data);
      } catch (reason) { if (active) setError(reason instanceof Error ? reason.message : "Usage information could not be loaded."); }
      finally { if (active) setLoading(false); }
    }
    void load();
    return () => { active = false; };
  }, [user]);

  async function logout() { if (!auth) return; await signOut(auth); router.push("/"); }
  async function saveProfile() {
    if (!user || !auth) return;
    const name = profileName.trim();
    if (!name) { setError("Enter a display name."); return; }
    setError("");
    try {
      await updateProfile(user, { displayName: name });
      if (db) await setDoc(doc(db, "users", user.uid), { displayName: name, updatedAt: serverTimestamp() }, { merge: true });
      setProfileSaved(true);
      window.setTimeout(() => setProfileSaved(false), 1500);
    } catch { setError("The profile could not be updated."); }
  }
  const categories = ["chat", "writing", "study", "image", "voice", "files", "agents"];

  return <WorkspaceShell>
    <div className="workspace-top"><div><h1>Settings</h1><p>Account details, plan and workspace usage.</p></div></div>
    {loading ? <Loading label="Loading settings" /> : <div className="settings-grid">
      <section className="workspace-card settings-panel">
        <h2 className="section-title">Account</h2>
        <label className="form-field" htmlFor="profile-name">Display name
          <input className="input" id="profile-name" maxLength={80} value={profileName} onChange={(event) => setProfileName(event.target.value)} />
        </label>
        <div className="setting-row"><span>Email</span><strong>{user?.email || "Not available"}</strong></div>
        <div className="writing-actions">
          <button className="button button-secondary" type="button" onClick={() => void logout()}><LogOut size={14} />Sign out</button>
          <button className="button button-primary" type="button" onClick={() => void saveProfile()}>{profileSaved ? "Saved" : "Save profile"}</button>
        </div>
      </section>
      <section className="workspace-card settings-panel">
        <h2 className="section-title">Plan and daily usage</h2>
        <div className="setting-row"><span>Current plan</span><strong>{usage?.planName || "Free"}</strong></div>
        {categories.map((category) => <div className="setting-row" key={category}><span>{category[0].toUpperCase() + category.slice(1)}</span><strong>{usage?.counts[category] || 0} / {usage?.limits[category] || 0}</strong></div>)}
        <p className="muted-text">Pro limits are prepared, but subscriptions and plan upgrades are not enabled yet.</p>
      </section>
      {error && <div className="settings-wide error-note" role="alert">{error}</div>}
    </div>}
  </WorkspaceShell>;
}