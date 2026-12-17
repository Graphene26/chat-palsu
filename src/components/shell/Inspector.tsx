"use client"

import * as React from "react"
import { useUiStore, type InspectorTab } from "@/store/ui"
import { cn } from "@/lib/utils"
import { MessageInspector } from "./MessageInspector"
import { ChatInspector } from "./ChatInspector"
import { DeviceInspector } from "./DeviceInspector"

const TABS: { id: InspectorTab; label: string }[] = [
  { id: "message", label: "Message" },
  { id: "chat", label: "Chat" },
  { id: "device", label: "Device" },
]

export function Inspector({ className }: { className?: string }) {
  const tab = useUiStore((s) => s.inspectorTab)
  const setTab = useUiStore((s) => s.setInspectorTab)
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
    const idx = TABS.findIndex((t) => t.id === tab)
    const next = (idx + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length
    setTab(TABS[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      <div role="tablist" aria-label="Inspector" onKeyDown={onKeyDown} className="flex h-10 shrink-0 items-stretch gap-4 border-b border-border px-4">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            id={`tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)}
            className={cn(
              "relative text-control font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:text-foreground",
              "focus-visible:after:bg-ring/40 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full",
              tab === t.id && "text-foreground after:bg-primary focus-visible:after:bg-primary",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="min-h-0 flex-1 overflow-y-auto">
        {tab === "message" ? <MessageInspector /> : tab === "chat" ? <ChatInspector /> : <DeviceInspector />}
      </div>
    </div>
  )
}
