"use client"

import Link from "next/link"
import { useStore } from "zustand"
import { Download, Ellipsis, FilePlus2, PanelLeft, Redo2, RotateCcw, Settings2, SunMoon, Undo2 } from "lucide-react"
import { toast } from "sonner"
import type { PlatformId } from "@/types/project"
import { useProjectStore } from "@/store/project"
import { useUiStore } from "@/store/ui"
import { useAppTheme } from "@/lib/app-theme"
import { platforms } from "@/platforms/registry"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { IconButton } from "./IconButton"
import { ThemeToggle } from "./ThemeToggle"
import { editor } from "./actions"
import { mod } from "./shortcut-labels"

const icon = { strokeWidth: 1.75, absoluteStrokeWidth: true } as const

function SaveIndicator() {
  const status = useUiStore((s) => s.saveStatus)
  if (status === "error")
    return (
      <span role="status" className="text-caption text-destructive">
        Not saved: browser storage is off
      </span>
    )
  return (
    <span role="status" className="sr-only text-caption text-muted-foreground xl:not-sr-only xl:inline">
      {status === "loading" ? "Loading" : status === "saving" ? "Saving" : "Saved in this browser"}
    </span>
  )
}

export function TopBar({ compactLeft, compactInspector }: { compactLeft: boolean; compactInspector: boolean }) {
  const [theme, setTheme] = useAppTheme()
  const title = useProjectStore((s) => s.project.title)
  const isSample = useProjectStore((s) => s.project.isSample)
  const platform = useProjectStore((s) => s.project.platform)
  const setTitle = useProjectStore((s) => s.setTitle)
  const setPlatform = useProjectStore((s) => s.setPlatform)
  const newBlank = useProjectStore((s) => s.newBlank)
  const loadSample = useProjectStore((s) => s.loadSample)
  const setLeftOpen = useUiStore((s) => s.setLeftOpen)
  const setInspectorOpen = useUiStore((s) => s.setInspectorOpen)
  const setExportOpen = useUiStore((s) => s.setExportOpen)
  const select = useUiStore((s) => s.select)
  const canUndo = useStore(useProjectStore.temporal, (s) => s.pastStates.length > 0)
  const canRedo = useStore(useProjectStore.temporal, (s) => s.futureStates.length > 0)

  function replace(kind: "blank" | "sample") {
    select(null)
    if (kind === "blank") newBlank()
    else loadSample()
    toast(kind === "blank" ? "Started a blank chat" : "Loaded the sample chat", {
      action: { label: "Undo", onClick: () => editor.undo() },
    })
  }

  return (
    <header className="flex h-[52px] shrink-0 items-center gap-2 border-b border-border bg-background px-3">
      {compactLeft ? (
        <IconButton label="Conversation panel" icon={<PanelLeft {...icon} />} size={32} onClick={() => setLeftOpen(true)} />
      ) : null}
      <Link
        href="/"
        className="flex shrink-0 items-center gap-2 rounded-md px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        aria-label="Fake Chat Studio home"
      >
        <span className="brand-mark size-6 rounded-md" aria-hidden="true" />
        <span className="hidden text-title font-semibold tracking-[-0.01em] lg:inline">Fake Chat Studio</span>
      </Link>
      <span className="mx-1 hidden h-5 w-px bg-border-strong sm:block" aria-hidden="true" />
      <div className="flex min-w-0 flex-1 items-center gap-2 md:flex-none">
        <label htmlFor="project-title" className="sr-only">
          Project name
        </label>
        <input
          id="project-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={(e) => !e.target.value.trim() && setTitle("Untitled chat")}
          className="h-8 w-full min-w-0 rounded-lg border border-transparent bg-transparent px-2 text-control font-medium outline-none hover:border-border focus-visible:border-primary focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--ring)_25%,transparent)] md:w-44"
        />
        {isSample ? (
          <span className="hidden h-5 items-center rounded-sm bg-muted px-1.5 text-caption font-medium text-text-secondary sm:inline-flex">Sample</span>
        ) : null}
      </div>

      <div className="mx-auto hidden md:block">
        <Select value={platform} onValueChange={(v) => setPlatform(v as PlatformId)}>
          <SelectTrigger aria-label="Platform" className="h-8 w-44 rounded-lg text-control">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-xl p-1 shadow-popover">
            {platforms.map((p) => (
              <SelectItem key={p.id} value={p.id} className="h-8 rounded-md text-control">
                <p.Logo size={16} />
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex shrink-0 items-center gap-1 md:ml-0">
        <SaveIndicator />
        <IconButton label="Undo" shortcut={`${mod}Z`} icon={<Undo2 {...icon} />} disabled={!canUndo} onClick={editor.undo} className="hidden sm:inline-flex" />
        <IconButton label="Redo" shortcut={`⇧${mod}Z`} icon={<Redo2 {...icon} />} disabled={!canRedo} onClick={editor.redo} className="hidden sm:inline-flex" />
        <ThemeToggle className="hidden sm:inline-flex" />
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="More"
            className="inline-flex size-8 items-center justify-center rounded-lg outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40 data-[state=open]:bg-accent"
          >
            <Ellipsis className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-48 rounded-xl p-1 shadow-popover">
            <DropdownMenuItem className="gap-2 text-control [&_svg]:size-4" onSelect={() => replace("blank")}>
              <FilePlus2 strokeWidth={1.75} aria-hidden="true" /> New blank chat
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2 text-control [&_svg]:size-4" onSelect={() => replace("sample")}>
              <RotateCcw strokeWidth={1.75} aria-hidden="true" /> Load sample chat
            </DropdownMenuItem>
            {/* The theme button is hidden below 640px to make room for the title. */}
            <DropdownMenuItem className="gap-2 text-control sm:hidden [&_svg]:size-4" onSelect={() => setTheme(theme === "dark" ? "light" : "dark")}>
              <SunMoon strokeWidth={1.75} aria-hidden="true" /> {theme === "dark" ? "Light theme" : "Dark theme"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {compactInspector ? (
          <IconButton label="Chat settings" icon={<Settings2 {...icon} />} onClick={() => setInspectorOpen(true)} />
        ) : null}
        <span className="mx-1.5 hidden h-5 w-px bg-border-strong sm:block" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setExportOpen(true)}
          className="btn-export inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-control font-medium text-primary-foreground outline-none transition-colors duration-[var(--dur-fast)] hover:bg-primary-hover active:bg-primary-active focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Download className="hidden size-4 sm:block" strokeWidth={1.75} aria-hidden="true" />
          Export
        </button>
      </div>
    </header>
  )
}
