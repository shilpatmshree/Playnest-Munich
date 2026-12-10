"use client";

import { useLayoutEffect } from "react";
import { THEME_STORAGE_KEY as STORAGE_KEY } from "@/lib/theme";

function currentTheme(): "dark" | "light" {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

// Same logic as THEME_SCRIPT in lib/theme.ts.
function applyInitialTheme() {
  let theme: string | null = null;
  try {
    theme = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage unavailable: fall back to the device setting.
  }
  if (theme !== "dark" && theme !== "light") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", theme);
}

export function ThemeToggle() {
  // React resets <html> attributes on the development remount; re-apply the theme before paint.
  // In production this is a no-op.
  useLayoutEffect(applyInitialTheme, []);

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (e.g. private mode): the switch still works for this visit.
    }
  }

  // The label is chosen by CSS (dark: variant), so server and browser render the same HTML.
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-3 text-base sm:px-4 font-medium text-stone-800 shadow-sm transition hover:border-violet-400 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-violet-400"
    >
      <span className="dark:hidden">
        <span aria-hidden>🌙</span> <span className="sr-only sm:not-sr-only">Dark mode</span>
      </span>
      <span className="hidden dark:inline">
        <span aria-hidden>☀️</span> <span className="sr-only sm:not-sr-only">Light mode</span>
      </span>
    </button>
  );
}
