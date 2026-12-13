"use client";

import { SunMoon } from "lucide-react";
import { useEffect } from "react";

type Theme = "light" | "dark";

export function ThemeToggle() {
  useEffect(() => {
    let initial: Theme = "light";
    try {
      const saved = window.localStorage.getItem("ai-powerhub-theme");
      initial = saved === "dark" || saved === "light"
        ? saved
        : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch {
      initial = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.dataset.theme = initial;
  }, []);

  function toggle() {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("ai-powerhub-theme", next);
    } catch {
      return;
    }
  }

  return <button className="icon-button theme-toggle" type="button" onClick={toggle} aria-label="Toggle light and dark mode" title="Toggle light and dark mode"><SunMoon size={16} /></button>;
}
