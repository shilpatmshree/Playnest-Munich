export const THEME_STORAGE_KEY = "theme";

// Runs in <head> before the page is painted (see app/layout.tsx), so a saved dark choice never
// flashes light first. Without a saved choice, the device's own setting is used.
// components/ThemeToggle.tsx (applyInitialTheme) mirrors this logic.
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
