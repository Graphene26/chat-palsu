"use client"

import * as React from "react"
import { CheckCircle2, Download, X } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { useProjectStore } from "@/store/project"
import { useUiStore } from "@/store/ui"
import { downloadBlob, exportFilename, exportPng, type ExportArea } from "@/lib/export-png"
import { deviceSize } from "@/platforms/shared/device"
import { SegmentedControl } from "./SegmentedControl"
import { Field, SwitchRow } from "./fields"
import { ChatCanvas } from "./ChatCanvas"
import { IconButton } from "./IconButton"

type Phase = { kind: "idle" } | { kind: "working"; progress: number } | { kind: "done"; blob: Blob; filename: string } | { kind: "error"; message: string }

const THUMB_W = 132

export function ExportDialog() {
  const open = useUiStore((s) => s.exportOpen)
  const setOpen = useUiStore((s) => s.setExportOpen)
  const project = useProjectStore((s) => s.project)
  const [scale, setScale] = React.useState<"1" | "2" | "3">("2")
  const [area, setArea] = React.useState<ExportArea>("frame")
  const [watermark, setWatermark] = React.useState(true)
  const [phase, setPhase] = React.useState<Phase>({ kind: "idle" })
  const run = React.useRef(0)
  const exportRef = React.useRef<HTMLButtonElement>(null)
  const hasFrame = project.appearance.device !== "none"
  const effectiveArea: ExportArea = hasFrame ? area : "screen"

  const size = deviceSize(project.appearance.device, effectiveArea)

  function close(next: boolean) {
    if (!next) {
      run.current++
      setPhase({ kind: "idle" })
    }
    setOpen(next)
  }

  async function start() {
    const root = document.getElementById("export-root")
    if (!root) {
      setPhase({ kind: "error", message: "The canvas is not ready yet. Try again in a moment." })
      return
    }
    const id = ++run.current
    setPhase({ kind: "working", progress: 0 })
    try {
      const n = Number(scale) as 1 | 2 | 3
      const blob = await exportPng(root, {
        scale: n,
        area: effectiveArea,
        watermark,
        onProgress: (p) => run.current === id && setPhase({ kind: "working", progress: p }),
      })
      if (run.current !== id) return
      const filename = exportFilename(project.title, project.platform, n)
      downloadBlob(blob, filename)
      setPhase({ kind: "done", blob, filename })
    } catch (e) {
      if (run.current !== id) return
      setPhase({ kind: "error", message: e instanceof Error ? e.message : "Export failed." })
    }
  }

  const n = Number(scale)
  const frameSize = deviceSize(project.appearance.device, "frame")
  const thumbScale = THUMB_W / frameSize.w

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          exportRef.current?.focus()
        }}
        className="gap-0 overflow-hidden rounded-xl p-0 shadow-modal sm:max-w-[480px]">
        <div className="flex items-center justify-between px-6 pt-5 pb-1">
          <DialogTitle className="text-modal-title font-semibold tracking-[-0.015em]">Export</DialogTitle>
          <IconButton label="Close" shortcut="Esc" icon={<X strokeWidth={1.75} />} onClick={() => close(false)} />
        </div>
        <DialogDescription className="px-6 text-body text-muted-foreground">PNG of the phone screen. Nothing leaves your browser.</DialogDescription>

        {phase.kind === "working" ? (
          <div className="flex flex-col items-center gap-3 px-6 py-10" role="status" aria-live="polite">
            <span className="spinner-gradient size-12 rounded-full" aria-hidden="true" />
            <span className="font-mono text-body">{Math.round(phase.progress * 100)}%</span>
            <button type="button" onClick={() => close(false)} className="h-8 rounded-lg px-3 text-control font-medium outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40">
              Cancel
            </button>
          </div>
        ) : phase.kind === "done" ? (
          <div className="flex flex-col items-center gap-3 px-6 py-10 text-center" role="status">
            <CheckCircle2 className="size-5 text-success" strokeWidth={1.75} aria-hidden="true" />
            <p className="text-body">
              Downloaded <span className="font-mono">{phase.filename}</span>
            </p>
            <button
              type="button"
              onClick={() => downloadBlob(phase.blob, phase.filename)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-3 text-control font-medium outline-none hover:border-border-strong hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              <Download className="size-4" strokeWidth={1.75} aria-hidden="true" />
              Download again
            </button>
          </div>
        ) : (
          <div className="flex gap-5 px-6 pt-5 pb-6">
            <div className="flex min-w-0 flex-1 flex-col gap-4">
              <Field label="Scale">
                <SegmentedControl
                  label="Scale"
                  stretch
                  value={scale}
                  onChange={setScale}
                  options={[
                    { value: "1", label: "1x" },
                    { value: "2", label: "2x" },
                    { value: "3", label: "3x" },
                  ]}
                />
              </Field>
              {hasFrame ? (
                <Field label="Area">
                  <SegmentedControl<ExportArea>
                    label="Area"
                    stretch
                    value={area}
                    onChange={setArea}
                    options={[
                      { value: "frame", label: "With frame" },
                      { value: "screen", label: "Screen only" },
                    ]}
                  />
                </Field>
              ) : null}
              <SwitchRow id="export-watermark" label="Watermark" checked={watermark} onChange={setWatermark} />
              <p className="font-mono text-caption text-muted-foreground">
                {size.w * n} × {size.h * n} px{hasFrame && effectiveArea === "frame" ? ", transparent corners" : ""}
              </p>
              {phase.kind === "error" ? (
                <p role="alert" className="text-caption text-destructive">
                  {phase.message}
                </p>
              ) : null}
            </div>
            <div
              aria-hidden="true"
              className="relative shrink-0 overflow-hidden rounded-lg bg-stage"
              style={{ width: THUMB_W + 16, height: frameSize.h * thumbScale + 16 }}
            >
              <div className="pointer-events-none absolute top-2 left-2 origin-top-left" style={{ transform: `scale(${thumbScale})` }}>
                <ChatCanvas project={project} />
              </div>
            </div>
          </div>
        )}

        {phase.kind === "idle" || phase.kind === "error" ? (
          <div className="flex justify-end gap-2 border-t border-border px-6 py-4">
            <button
              type="button"
              onClick={() => close(false)}
              className="h-10 rounded-lg border border-border px-4 text-body font-medium outline-none hover:border-border-strong hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              Cancel
            </button>
            <button
              ref={exportRef}
              type="button"
              onClick={start}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-body font-medium text-primary-foreground outline-none hover:bg-primary-hover active:bg-primary-active focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Download className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
              Export PNG
            </button>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
