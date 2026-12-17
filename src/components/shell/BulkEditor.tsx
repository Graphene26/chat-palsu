"use client"

import * as React from "react"
import { toast } from "sonner"
import { AlertCircle } from "lucide-react"
import { useProjectStore, selectMe, selectThem } from "@/store/project"
import { useUiStore } from "@/store/ui"
import { applyScript, parseScript, serializeScript } from "@/lib/bulk-parser"
import { newId } from "@/lib/ids"
import { nowTime } from "@/lib/time"
import { cn } from "@/lib/utils"
import { inputClass } from "./fields"
import { Kbd } from "./Kbd"
import { mod } from "./shortcut-labels"

const HINT = ["them: Hi! @09:30", "me: Hey", "-- Today --", "me: [photo] caption", "me: [voice 0:07]", "them: [sticker 😂]"]

/** Script mode: edit the whole conversation as text, apply as one undo step. */
export function BulkEditor() {
  const [draft, setDraft] = React.useState(() => {
    const s = useProjectStore.getState()
    return serializeScript(s.project.messages, selectMe(s).id)
  })
  const setMode = useUiStore((s) => s.setEditorMode)
  const errorId = React.useId()
  const { items, errors } = React.useMemo(() => parseScript(draft), [draft])

  function apply() {
    if (errors.length) return
    const s = useProjectStore.getState()
    const next = applyScript(items, s.project.messages, { me: selectMe(s).id, them: selectThem(s).id }, newId, nowTime())
    s.replaceMessages(next)
    useUiStore.getState().select(null)
    setMode("write")
    toast.success(`Applied ${next.length} ${next.length === 1 ? "message" : "messages"}`)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 px-4 pb-4">
      <textarea
        aria-label="Conversation script"
        aria-invalid={errors.length > 0}
        aria-describedby={errors.length ? errorId : undefined}
        spellCheck={false}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
            e.preventDefault()
            apply()
          }
        }}
        placeholder={HINT.join("\n")}
        className={cn(inputClass, "h-auto min-h-0 flex-1 resize-none py-2 font-mono text-caption leading-5")}
      />
      {errors.length ? (
        <ul id={errorId} className="flex max-h-24 flex-col gap-1 overflow-y-auto text-caption text-destructive">
          {errors.slice(0, 4).map((e) => (
            <li key={e.line} className="flex items-start gap-1.5">
              <AlertCircle className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              {e.message}
            </li>
          ))}
          {errors.length > 4 ? <li className="pl-5">{errors.length - 4} more lines to fix</li> : null}
        </ul>
      ) : (
        <p className="text-caption text-muted-foreground">
          One message per line: <span className="font-mono">me:</span> or <span className="font-mono">them:</span>. Add{" "}
          <span className="font-mono">@09:41</span> for a time, <span className="font-mono">-- Today --</span> for a date chip,{" "}
          <span className="font-mono">[photo]</span>, <span className="font-mono">[voice 0:07]</span> or{" "}
          <span className="font-mono">[sticker 😂]</span>.
        </p>
      )}
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setMode("write")}
          className="h-8 rounded-lg px-3 text-control font-medium text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={apply}
          disabled={errors.length > 0}
          className="inline-flex h-8 items-center gap-2 rounded-lg bg-primary px-3 text-control font-medium text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Apply
          <Kbd>{`${mod}↵`}</Kbd>
        </button>
      </div>
    </div>
  )
}
