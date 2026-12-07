"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { SITE_THEME_CHANGE_EVENT, SITE_THEME_STORAGE_KEY, type SiteTheme } from "@/lib/theme";

function subscribeToThemeChanges(onChange: () => void) {
  window.addEventListener(SITE_THEME_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(SITE_THEME_CHANGE_EVENT, onChange);
}

function getThemeSnapshot() {
  return document.documentElement.dataset.siteTheme === "white";
}

function getServerThemeSnapshot() {
  return false;
}

export default function ThemeToggle() {
  const isLightTheme = useSyncExternalStore(
    subscribeToThemeChanges,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextTheme: SiteTheme = root.dataset.siteTheme === "white" ? "green" : "white";

    if (nextTheme === "white") {
      root.dataset.siteTheme = "white";
    } else {
      delete root.dataset.siteTheme;
    }

    window.dispatchEvent(new Event(SITE_THEME_CHANGE_EVENT));

    try {
      window.localStorage.setItem(SITE_THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      console.error("Could not save the selected site theme:", error);
    }
  };

  return (
    <button
      type="button"
      aria-label={isLightTheme ? "Switch to dark mode" : "Switch to light mode"}
      aria-pressed={!isLightTheme}
      title={isLightTheme ? "Switch to dark mode" : "Switch to light mode"}
      onClick={toggleTheme}
      className="inline-flex h-10 shrink-0 items-center rounded-full border border-[#063B00]/20 bg-white p-1 text-[#063B00] shadow-sm transition hover:border-[#90B800] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#063B00]"
    >
      <span
        aria-hidden="true"
        className={`relative flex h-7 w-14 items-center justify-between rounded-full px-1.5 transition-colors ${
          isLightTheme ? "bg-[#90B800]" : "bg-[#063B00]"
        }`}
      >
        <Moon size={13} className="text-[#E1E100]" />
        <Sun size={13} className="text-white" />
        <span
          className={`absolute left-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#063B00] shadow transition-transform duration-200 ${
            isLightTheme ? "translate-x-7" : "translate-x-0"
          }`}
        >
          {isLightTheme ? <Sun size={12} /> : <Moon size={12} />}
        </span>
      </span>
    </button>
  );
}