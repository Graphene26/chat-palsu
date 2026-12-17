"use client"

import * as React from "react"
import { useProjectStore } from "@/store/project"
import { useUiStore } from "@/store/ui"
import { ChatCanvas } from "./ChatCanvas"
import { FloatingToolbar } from "./FloatingToolbar"

const PAD = 48
const TOOLBAR_SPACE = 76

interface Rect {
  top: number
  left: number
  width: number
  height: number
}

export function Stage() {
  const project = useProjectStore((s) => s.project)
  const status = useUiStore((s) => s.saveStatus)
  const selectedId = useUiStore((s) => s.selectedId)
  const select = useUiStore((s) => s.select)
  const fit = useUiStore((s) => s.fit)
  const manualZoom = useUiStore((s) => s.zoom)

  const viewportRef = React.useRef<HTMLDivElement>(null)
  const innerRef = React.useRef<HTMLDivElement>(null)
  const [viewport, setViewport] = React.useState({ w: 0, h: 0 })
  const [device, setDevice] = React.useState({ w: 414, h: 868 })
  const [outline, setOutline] = React.useState<Rect | null>(null)

  React.useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setViewport({ w: entry.contentRect.width, h: entry.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  React.useLayoutEffect(() => {
    const root = innerRef.current?.querySelector<HTMLElement>("#export-root")
    if (!root) return
    const measure = () => setDevice({ w: root.offsetWidth, h: root.offsetHeight })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    return () => ro.disconnect()
  }, [status])

  const fitZoom =
    viewport.w > 0 ? Math.max(0.25, Math.min(1, (viewport.w - PAD * 2) / device.w, (viewport.h - PAD - TOOLBAR_SPACE) / device.h)) : 1
  const zoom = fit ? Math.floor(fitZoom * 100) / 100 : manualZoom

  // Keep the selection outline on the selected message (overlay layer, outside the export node).
  React.useLayoutEffect(() => {
    const inner = innerRef.current
    if (!inner || !selectedId) {
      setOutline(null)
      return
    }
    const update = () => {
      const row = inner.querySelector<HTMLElement>(`[data-msg-id="${CSS.escape(selectedId)}"]`)
      // Hug the bubble (first child), not the full-width row.
      const target = (row?.firstElementChild as HTMLElement | null) ?? row
      const screen = inner.querySelector<HTMLElement>(".cv-screen")
      if (!target || !screen) return setOutline(null)
      const base = inner.getBoundingClientRect()
      const r = target.getBoundingClientRect()
      const s = screen.getBoundingClientRect()
      // Messages scrolled out of the visible screen get no outline.
      if (r.bottom < s.top || r.top > s.bottom) return setOutline(null)
      const top = Math.max(r.top, s.top)
      const bottom = Math.min(r.bottom, s.bottom)
      setOutline({ top: (top - base.top) / zoom, left: (r.left - base.left) / zoom, width: r.width / zoom, height: (bottom - top) / zoom })
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(inner)
    return () => ro.disconnect()
  }, [selectedId, project, zoom])

  return (
    <section aria-label="Canvas" data-zoom={zoom} className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
      <div ref={viewportRef} className="stage flex-1 overflow-auto" onClick={(e) => e.target === e.currentTarget && select(null)}>
        <div
          className="mx-auto flex min-h-full items-start justify-center"
          style={{ padding: `${PAD}px ${PAD}px ${TOOLBAR_SPACE}px`, minWidth: device.w * zoom + PAD * 2 }}
          onClick={(e) => e.target === e.currentTarget && select(null)}
        >
          {status === "loading" ? (
            <div
              role="status"
              className="flex items-center justify-center rounded-2xl border border-border bg-card text-body text-muted-foreground"
              style={{ width: device.w * zoom, height: device.h * zoom }}
            >
              Loading your chat
            </div>
          ) : (
            <div style={{ width: device.w * zoom, height: device.h * zoom }} className="relative shrink-0">
              <div ref={innerRef} className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${zoom})` }}>
                <ChatCanvas project={project} id="export-root" onPick={select} />
                <div className="stage-overlay pointer-events-none absolute inset-0" aria-hidden="true">
                  {outline ? (
                    <span
                      data-selection-outline
                      className="absolute rounded-[10px] outline-[1.5px] outline-primary outline-offset-2 outline-solid"
                      style={{ top: outline.top, left: outline.left, width: outline.width, height: outline.height, outlineWidth: 1.5 / zoom }}
                    />
                  ) : null}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center px-4">
        <FloatingToolbar zoom={zoom} />
      </div>
    </section>
  )
}
