"use client"

import { useSyncExternalStore } from "react"

export type AppTheme = "light" | "dark"

export const APP_THEME_KEY = "fcs:app-theme"

/** Inline script run before paint so the stored shell theme never flashes. */
export const appThemeScript = `(function(){try{var t=localStorage.getItem("${APP_THEME_KEY}");document.documentElement.setAttribute("data-app-theme",t==="dark"?"dark":"light")}catch(e){document.documentElement.setAttribute("data-app-theme","light")}})()`

function read(): AppTheme {
  return document.documentElement.getAttribute("data-app-theme") === "dark" ? "dark" : "light"
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-app-theme"] })
  return () => observer.disconnect()
}

export function setAppTheme(theme: AppTheme) {
  document.documentElement.setAttribute("data-app-theme", theme)
  try {
    localStorage.setItem(APP_THEME_KEY, theme)
  } catch {
    // storage blocked: theme still applies for this visit
  }
}

export function useAppTheme(): [AppTheme, (t: AppTheme) => void] {
  const theme = useSyncExternalStore(subscribe, read, () => "light" as AppTheme)
  return [theme, setAppTheme]
}
