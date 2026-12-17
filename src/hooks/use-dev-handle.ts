"use client"

import * as React from "react"
import { useProjectStore } from "@/store/project"
import { useUiStore } from "@/store/ui"

declare global {
  interface Window {
    __fcs?: { project: typeof useProjectStore; ui: typeof useUiStore }
  }
}

/** Development only: lets e2e and visual scripts drive the stores. Stripped from production builds. */
export function useDevHandle() {
  React.useEffect(() => {
    if (process.env.NODE_ENV === "production") return
    window.__fcs = { project: useProjectStore, ui: useUiStore }
  }, [])
}
