"use client"

import { Clock, ImageUp, MessageSquarePlus, Trash2, X } from "lucide-react"
import { toast } from "sonner"
import type { MessageKind, Receipt } from "@/types/project"
import { useProjectStore } from "@/store/project"
import { useUiStore } from "@/store/ui"
import { getPlatform } from "@/platforms/registry"
import { normalizeTime, nowTime, shiftTime } from "@/lib/time"
import { pickImage } from "@/lib/file"
import { Field, FieldRow, InspectorSection, SelectInput, SwitchRow, TextArea, TextInput } from "./fields"
import { SegmentedControl } from "./SegmentedControl"
import { editor } from "./actions"
import { messagePreview } from "./message-preview"
import * as React from "react"

const REACTIONS = ["", "👍", "❤️", "😂", "😮", "😢", "🙏", "🔥"]

const KIND_LABEL: Record<MessageKind, string> = {
  text: "Text",
  image: "Photo",
  voice: "Voice note",
  sticker: "Sticker",
  date: "Date separator",
}

function TimeField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [draft, setDraft] = React.useState(value)
  const [error, setError] = React.useState("")
  const [prev, setPrev] = React.useState(value)
  if (prev !== value) {
    setPrev(value)
    setDraft(value)
    setError("")
  }
  function commit(next: string) {
    const norm = normalizeTime(next)
    if (!norm) {
      setError("Use 24h time, for example 09:41")
      return
    }
    setError("")
    onChange(norm)
  }
  const chip =
    "h-6 rounded-md border border-border px-2 font-mono text-caption text-foreground outline-none hover:border-border-strong hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40"
  return (
    <Field label="Timestamp" htmlFor="msg-time" error={error}>
      <div className="relative">
        <Clock className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
        <TextInput
          id="msg-time"
          className="pl-8 font-mono"
          value={draft}
          aria-invalid={!!error}
          inputMode="numeric"
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => commit(draft)}
          onKeyDown={(e) => e.key === "Enter" && commit(draft)}
        />
      </div>
      <div className="flex gap-1.5">
        <button type="button" className={chip} onClick={() => onChange(nowTime())}>
          Now
        </button>
        <button type="button" className={chip} onClick={() => onChange(shiftTime(value, -1))}>
          -1m
        </button>
        <button type="button" className={chip} onClick={() => onChange(shiftTime(value, 1))}>
          +1m
        </button>
      </div>
    </Field>
  )
}

export function MessageInspector() {
  const selectedId = useUiStore((s) => s.selectedId)
  const project = useProjectStore((s) => s.project)
  const update = useProjectStore((s) => s.updateMessage)
  const message = project.messages.find((m) => m.id === selectedId)
  const caps = getPlatform(project.platform).capabilities

  if (!message) {
    return (
      <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
        <p className="text-body text-muted-foreground">Select a message in the list or on the canvas to edit it.</p>
        <button
          type="button"
          onClick={() => editor.addMessage()}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-secondary px-3 text-control font-medium hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40 outline-none"
        >
          <MessageSquarePlus className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Add message
        </button>
      </div>
    )
  }

  const me = project.participants.find((p) => p.isMe)!
  const them = project.participants.find((p) => !p.isMe)!
  const mine = message.senderId === me.id
  const set = (patch: Parameters<typeof update>[1]) => update(message.id, patch)
  const kinds: MessageKind[] = ["text", ...(caps.image ? (["image"] as const) : []), ...(caps.voice ? (["voice"] as const) : []), ...(caps.sticker ? (["sticker"] as const) : []), "date"]
  const textLabel = { text: "Message", image: "Caption", voice: "", sticker: "Emoji", date: "Label" }[message.kind]

  async function uploadMedia() {
    try {
      const url = await pickImage()
      if (url) set({ media: url })
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "The image could not be used.")
    }
  }

  return (
    <div>
      <InspectorSection title="Content">
        <Field label="Type" htmlFor="msg-kind">
          <SelectInput id="msg-kind" value={message.kind} onChange={(e) => set({ kind: e.target.value as MessageKind })}>
            {kinds.map((k) => (
              <option key={k} value={k}>
                {KIND_LABEL[k]}
              </option>
            ))}
          </SelectInput>
        </Field>
        {message.kind !== "date" ? (
          <Field label="Sender">
            <SegmentedControl
              label="Sender"
              stretch
              value={mine ? "me" : "them"}
              onChange={(v) => set({ senderId: v === "me" ? me.id : them.id })}
              options={[
                { value: "them", label: them.name || "Them" },
                { value: "me", label: "Me" },
              ]}
            />
          </Field>
        ) : null}
        {textLabel ? (
          <Field label={textLabel} htmlFor="msg-text" helper={message.kind === "sticker" ? "One emoji works best." : undefined}>
            {message.kind === "text" ? (
              <TextArea id="msg-text" value={message.text} onChange={(e) => set({ text: e.target.value })} placeholder="Type the message" />
            ) : (
              <TextInput id="msg-text" value={message.text} onChange={(e) => set({ text: e.target.value })} />
            )}
          </Field>
        ) : null}
        {message.kind === "image" ? (
          <Field label="Photo">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={uploadMedia}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-3 text-control font-medium outline-none hover:border-border-strong hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                <ImageUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
                {message.media ? "Replace photo" : "Upload photo"}
              </button>
              {message.media ? (
                <button
                  type="button"
                  onClick={() => set({ media: "" })}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-control outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40"
                >
                  <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  Remove
                </button>
              ) : null}
            </div>
          </Field>
        ) : null}
        {message.kind === "voice" ? (
          <FieldRow label="Duration" htmlFor="msg-duration">
            <div className="relative w-28">
              <input
                id="msg-duration"
                type="number"
                min={1}
                max={3600}
                value={message.durationSec}
                onChange={(e) => set({ durationSec: Math.max(1, Math.min(3600, Number(e.target.value) || 1)) })}
                className="h-8 w-full rounded-lg border border-input bg-card pr-9 pl-2.5 text-right font-mono text-control outline-none hover:border-border-strong focus-visible:border-primary focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--ring)_25%,transparent)]"
              />
              <span className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-caption text-muted-foreground">sec</span>
            </div>
          </FieldRow>
        ) : null}
      </InspectorSection>

      {message.kind !== "date" ? (
        <InspectorSection title="Details">
          <TimeField value={message.time} onChange={(time) => set({ time })} />
          {mine && caps.receipts.length > 0 ? (
            <Field label="Read receipt">
              <SegmentedControl<Receipt>
                label="Read receipt"
                stretch
                value={message.receipt}
                onChange={(receipt) => set({ receipt })}
                options={caps.receipts.map((r) => ({ value: r, label: caps.receiptLabels[r] }))}
              />
            </Field>
          ) : null}
          {caps.reactions ? (
            <FieldRow label="Reaction" htmlFor="msg-reaction">
              <SelectInput id="msg-reaction" value={message.reaction} onChange={(e) => set({ reaction: e.target.value })}>
                {REACTIONS.map((r) => (
                  <option key={r || "none"} value={r}>
                    {r || "None"}
                  </option>
                ))}
              </SelectInput>
            </FieldRow>
          ) : null}
          {caps.reply ? (
            <FieldRow label="Reply to" htmlFor="msg-reply">
              <SelectInput id="msg-reply" value={message.replyToId} onChange={(e) => set({ replyToId: e.target.value })}>
                <option value="">None</option>
                {project.messages
                  .filter((m) => m.id !== message.id && m.kind !== "date")
                  .map((m) => (
                    <option key={m.id} value={m.id}>
                      {(m.senderId === me.id ? "Me: " : `${them.name}: `) + messagePreview(m).slice(0, 40)}
                    </option>
                  ))}
              </SelectInput>
            </FieldRow>
          ) : null}
          {message.kind === "text" ? <SwitchRow id="msg-edited" label="Show Edited label" checked={message.edited} onChange={(edited) => set({ edited })} /> : null}
        </InspectorSection>
      ) : null}

      <div className="px-4 py-3">
        <button
          type="button"
          onClick={editor.deleteSelected}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-control font-medium text-destructive outline-none hover:bg-destructive-soft focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          <Trash2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Delete message
        </button>
      </div>
    </div>
  )
}
