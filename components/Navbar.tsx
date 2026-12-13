"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Search, Sun, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { useAuth } from "@/components/AuthProvider";
import { auth } from "@/lib/firebase";
import { NotificationMenu } from "@/components/NotificationMenu";

const links = [
  ["Home", "/"],
  ["Explore Tools", "/tools"],
  ["Categories", "/#categories"],
  ["Pricing", "/pricing"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="AI PowerHub home">
      <span className="brand-mark"><Sparkles size={17} strokeWidth={2.3} /></span>
      <span className="brand-name">AI PowerHub</span>
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => typeof window !== "undefined" && window.localStorage.getItem("ai-powerhub-theme") === "dark");
  const pathname = usePathname();
  const { user } = useAuth();
  const router = useRouter();


  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    window.localStorage.setItem("ai-powerhub-theme", next ? "dark" : "light");
  }

  async function logout() {
    if (auth) await signOut(auth);
    setOpen(false);
    router.push("/");
  }

  return (
    <header className="topbar">
      <Brand />
      <nav className="top-links" aria-label="Main navigation">
        {links.map(([label, href]) => <Link className={pathname === href ? "active" : ""} href={href} key={href}>{label}</Link>)}
      </nav>
      <div className="top-actions">
        <Link className="icon-button nav-search" href="/tools" aria-label="Search tools"><Search size={17} /></Link>
        <button className="icon-button theme-toggle" type="button" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={toggleTheme}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
        {user ? <><NotificationMenu /><Link className="nav-avatar" href="/dashboard" aria-label="Open dashboard">{(user.displayName || user.email || "N").slice(0, 1).toUpperCase()}</Link><Link className="button button-secondary nav-dashboard" href="/dashboard">Dashboard</Link><button className="button button-primary nav-signout" type="button" onClick={() => void logout()}>Sign out</button></> : <>
          <Link className="button button-quiet" href="/login">Sign in</Link>
          <Link className="button button-primary" href="/signup">Sign up</Link>
        </>}
        <button className="icon-button mobile-menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([label, href]) => <Link href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>)}{user ? <><Link href="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link><button type="button" onClick={() => void logout()}>Sign out</button></> : <><Link href="/login" onClick={() => setOpen(false)}>Login</Link><Link href="/signup" onClick={() => setOpen(false)}>Sign up</Link></>}</nav>}
    </header>
  );
}