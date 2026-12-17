"use client"

import * as React from "react"
import { useUiStore } from "@/store/ui"
import { editor } from "@/components/shell/actions"

function isTyping(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null
  if (!el) return false
  return el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)
}

/** Global editor shortcuts (DESIGN.md §8). Fields keep their native editing keys. */
export function useShortcuts() {
  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const ui = useUiStore.getState()
      const modKey = e.metaKey || e.ctrlKey
      const key = e.key.toLowerCase()
      const typing = isTyping(e.target)
      const dialogOpen = !!document.querySelector('[role="dialog"]')

      if (modKey && key === "e") {
        e.preventDefault()
        ui.setExportOpen(true)
        return
      }
      if (dialogOpen || typing) return

      if (modKey && key === "z") {
        e.preventDefault()
        if (e.shiftKey) editor.redo()
        else editor.undo()
      } else if (modKey && key === "y") {
        e.preventDefault()
        editor.redo()
      } else if (modKey && key === "d") {
        e.preventDefault()
        editor.duplicateSelected()
      } else if (modKey && e.key === "Enter") {
        e.preventDefault()
        editor.addMessage()
      } else if (modKey && (e.key === "=" || e.key === "+")) {
        e.preventDefault()
        ui.setZoom(currentZoom() + 0.1)
      } else if (modKey && (e.key === "-" || e.key === "_")) {
        e.preventDefault()
        ui.setZoom(currentZoom() - 0.1)
      } else if (!modKey && e.shiftKey && e.code === "Digit1") {
        e.preventDefault()
        ui.setFit(true)
      } else if (!modKey && !e.altKey && key === "s" && ui.selectedId) {
        e.preventDefault()
        editor.swapSelected()
      } else if (!modKey && (e.key === "Backspace" || e.key === "Delete") && ui.selectedId) {
        e.preventDefault()
        editor.deleteSelected()
      } else if (e.key === "Escape" && ui.selectedId) {
        ui.select(null)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])
}

/** The zoom the stage is showing right now (fit mode computes it, so read it from the DOM). */
function currentZoom(): number {
  const el = document.querySelector<HTMLElement>("[data-zoom]")
  return el ? Number(el.dataset.zoom) || 1 : useUiStore.getState().zoom
}
