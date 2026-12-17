"use client"

import { useStore } from "zustand"
import { ArrowLeftRight, Copy, Maximize, MessageSquarePlus, Redo2, Trash2, Undo2, ZoomIn, ZoomOut } from "lucide-react"
import { useProjectStore } from "@/store/project"
import { useUiStore, ZOOM_MAX, ZOOM_MIN } from "@/store/ui"
import { IconButton } from "./IconButton"
import { editor } from "./actions"
import { mod } from "./shortcut-labels"

const icon = { strokeWidth: 1.75, absoluteStrokeWidth: true } as const

function Divider() {
  return <span className="mx-1.5 h-5 w-px shrink-0 bg-border-strong" aria-hidden="true" />
}

export function FloatingToolbar({ zoom }: { zoom: number }) {
  const selectedId = useUiStore((s) => s.selectedId)
  const setZoom = useUiStore((s) => s.setZoom)
  const setFit = useUiStore((s) => s.setFit)
  const fit = useUiStore((s) => s.fit)
  const selected = useProjectStore((s) => s.project.messages.find((m) => m.id === selectedId))
  const canUndo = useStore(useProjectStore.temporal, (s) => s.pastStates.length > 0)
  const canRedo = useStore(useProjectStore.temporal, (s) => s.futureStates.length > 0)

  return (
    <div
      role="toolbar"
      aria-label="Canvas tools"
      className="pointer-events-auto flex h-11 items-center gap-0.5 rounded-xl border border-border bg-popover p-1 shadow-toolbar"
    >
      <IconButton size={36} side="top" label="Add message" shortcut={`${mod}↵`} icon={<MessageSquarePlus {...icon} />} onClick={() => editor.addMessage()} />
      <IconButton
        size={36}
        side="top"
        label="Swap sender"
        shortcut="S"
        icon={<ArrowLeftRight {...icon} />}
        disabled={!selected || selected.kind === "date"}
        onClick={editor.swapSelected}
      />
      <IconButton size={36} side="top" label="Duplicate" shortcut={`${mod}D`} icon={<Copy {...icon} />} disabled={!selected} onClick={editor.duplicateSelected} />
      <IconButton size={36} side="top" label="Delete" shortcut="⌫" icon={<Trash2 {...icon} />} disabled={!selected} onClick={editor.deleteSelected} />
      <Divider />
      <IconButton size={36} side="top" label="Undo" shortcut={`${mod}Z`} icon={<Undo2 {...icon} />} disabled={!canUndo} onClick={editor.undo} />
      <IconButton size={36} side="top" label="Redo" shortcut={`⇧${mod}Z`} icon={<Redo2 {...icon} />} disabled={!canRedo} onClick={editor.redo} />
      <Divider />
      {/* Below 640px the zoom stepper does not fit; Fit stays, which is what a phone needs. */}
      <IconButton size={36} side="top" className="hidden sm:inline-flex" label="Zoom out" shortcut={`${mod}−`} icon={<ZoomOut {...icon} />} disabled={zoom <= ZOOM_MIN} onClick={() => setZoom(zoom - 0.1)} />
      <button
        type="button"
        onClick={() => setZoom(1)}
        aria-label={`Zoom ${Math.round(zoom * 100)} percent. Reset to 100 percent`}
        title="Reset to 100%"
        className="hidden h-9 w-12 rounded-lg font-mono text-caption sm:block text-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40"
      >
        {Math.round(zoom * 100)}%
      </button>
      <IconButton size={36} side="top" className="hidden sm:inline-flex" label="Zoom in" shortcut={`${mod}=`} icon={<ZoomIn {...icon} />} disabled={zoom >= ZOOM_MAX} onClick={() => setZoom(zoom + 0.1)} />
      <IconButton size={36} side="top" label="Fit to screen" shortcut="⇧1" pressed={fit} icon={<Maximize {...icon} />} onClick={() => setFit(true)} />
    </div>
  )
}
