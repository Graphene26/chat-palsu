"use client"

import * as React from "react"
import { toast } from "sonner"
import { useProjectStore } from "@/store/project"
import { useUiStore } from "@/store/ui"
import { loadStoredProject, saveProject } from "@/store/persistence"
import { platforms } from "@/platforms/registry"

/** Reads ?platform= from a landing catalog link once, then cleans the URL. */
function takePlatformParam() {
  const url = new URL(window.location.href)
  const id = url.searchParams.get("platform")
  if (!id) return null
  url.searchParams.delete("platform")
  window.history.replaceState(null, "", url.pathname + url.search + url.hash)
  return platforms.find((p) => p.id === id)?.id ?? null
}

/** Loads the saved project after mount, then autosaves every change (debounced). */
export function usePersistence() {
  React.useEffect(() => {
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    let unsub: (() => void) | undefined
    const ui = useUiStore.getState()

    loadStoredProject()
      .then((stored) => {
        if (cancelled) return
        const wanted = takePlatformParam()
        const project = stored ?? useProjectStore.getState().project
        if (stored || wanted) useProjectStore.getState().loadProject(wanted ? { ...project, platform: wanted } : project)
        // loadProject runs before autosave subscribes, so keep a deep-linked platform explicitly.
        if (wanted) void saveProject(useProjectStore.getState().project).catch(() => {})
        ui.setSaveStatus("saved")
      })
      .catch(() => {
        if (cancelled) return
        ui.setSaveStatus("error")
        toast.error("Browser storage is unavailable, so changes will not be kept after you close this tab.")
      })
      .finally(() => {
        if (cancelled) return
        unsub = useProjectStore.subscribe((state, prev) => {
          if (state.project === prev.project) return
          if (useUiStore.getState().saveStatus === "error") return
          useUiStore.getState().setSaveStatus("saving")
          clearTimeout(timer)
          timer = setTimeout(() => {
            saveProject(useProjectStore.getState().project)
              .then(() => useUiStore.getState().setSaveStatus("saved"))
              .catch(() => {
                useUiStore.getState().setSaveStatus("error")
                toast.error("Saving failed. Your browser storage may be full or blocked.")
              })
          }, 400)
        })
      })

    return () => {
      cancelled = true
      clearTimeout(timer)
      unsub?.()
    }
  }, [])
}
