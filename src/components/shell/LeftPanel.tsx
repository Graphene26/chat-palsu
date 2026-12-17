"use client"

import { useProjectStore } from "@/store/project"
import { useUiStore } from "@/store/ui"
import { cn } from "@/lib/utils"
import { ShellAvatar } from "./ShellAvatar"
import { MessageList } from "./MessageList"
import { Composer } from "./Composer"
import { BulkEditor } from "./BulkEditor"
import { SegmentedControl } from "./SegmentedControl"

export function LeftPanel({ className }: { className?: string }) {
  const participants = useProjectStore((s) => s.project.participants)
  const count = useProjectStore((s) => s.project.messages.length)
  const setTab = useUiStore((s) => s.setInspectorTab)
  const setInspectorOpen = useUiStore((s) => s.setInspectorOpen)
  const mode = useUiStore((s) => s.editorMode)
  const setMode = useUiStore((s) => s.setEditorMode)

  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      <div className="shrink-0 border-b border-border px-4 pt-3 pb-3">
        <h2 className="text-micro font-medium tracking-[0.04em] text-muted-foreground uppercase">People</h2>
        <ul className="mt-2 flex flex-col gap-0.5">
          {participants.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => {
                  setTab("chat")
                  setInspectorOpen(true)
                }}
                className="flex h-9 w-full items-center gap-2 rounded-lg px-2 text-left outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                <ShellAvatar person={p} size={24} />
                <span className="min-w-0 flex-1 truncate text-control">{p.name || "Unnamed"}</span>
                <span className="text-caption text-muted-foreground">{p.isMe ? "Me" : "Contact"}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex shrink-0 items-center gap-2 px-4 pt-3 pb-2">
        <h2 className="text-micro font-medium tracking-[0.04em] text-muted-foreground uppercase">Messages</h2>
        <span className="font-mono text-caption text-muted-foreground" aria-label={`${count} messages`}>
          {count}
        </span>
        <SegmentedControl
          label="Editing mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: "write", label: "List" },
            { value: "bulk", label: "Script" },
          ]}
          className="ml-auto"
        />
      </div>
      {mode === "bulk" ? (
        <BulkEditor />
      ) : (
        <>
          <div className="min-h-0 flex-1 overflow-y-auto pb-2">
            <MessageList />
          </div>
          <Composer />
        </>
      )}
    </div>
  )
}
