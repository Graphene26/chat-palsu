"use client"

import * as React from "react"
import { CalendarDays, Ellipsis, Image as ImageIcon, Mic, Smile } from "lucide-react"
import { toast } from "sonner"
import type { Message } from "@/types/project"
import { useProjectStore } from "@/store/project"
import { useUiStore } from "@/store/ui"
import { getPlatform } from "@/platforms/registry"
import { pickImage } from "@/lib/file"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { SegmentedControl } from "./SegmentedControl"
import { TextArea } from "./fields"
import { mod } from "./shortcut-labels"

export function Composer() {
  const [text, setText] = React.useState("")
  const [side, setSide] = React.useState<"them" | "me">("them")
  const project = useProjectStore((s) => s.project)
  const addMessage = useProjectStore((s) => s.addMessage)
  const select = useUiStore((s) => s.select)
  const caps = getPlatform(project.platform).capabilities
  const me = project.participants.find((p) => p.isMe)!
  const them = project.participants.find((p) => !p.isMe)!

  function add(partial: Partial<Message>, asMe = side === "me") {
    const id = addMessage({ senderId: asMe ? me.id : them.id, ...partial })
    select(id)
  }

  function submit(asMe: boolean) {
    const value = text.trim()
    if (!value) return
    add({ text: value }, asMe)
    setText("")
  }

  async function addPhoto() {
    try {
      const media = await pickImage()
      add({ kind: "image", media: media ?? "" })
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "The image could not be used.")
    }
  }

  const menuItem = "gap-2 text-control [&_svg]:size-4"

  return (
    <div className="flex flex-col gap-2 border-t border-border px-4 pt-3 pb-4">
      <div className="flex items-center justify-between gap-2">
        <SegmentedControl
          label="Send as"
          value={side}
          onChange={setSide}
          options={[
            { value: "them", label: them.name || "Them" },
            { value: "me", label: "Me" },
          ]}
        />
        <DropdownMenu>
          <Tooltip>
            <TooltipTrigger asChild>
              <DropdownMenuTrigger
                aria-label="Add another message type"
                className="inline-flex size-8 items-center justify-center rounded-lg outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40 data-[state=open]:bg-accent"
              >
                <Ellipsis className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </DropdownMenuTrigger>
            </TooltipTrigger>
            <TooltipContent>Photo, voice note, sticker, date</TooltipContent>
          </Tooltip>
          <DropdownMenuContent align="end" className="min-w-44 rounded-xl p-1 shadow-popover">
            {caps.image ? (
              <DropdownMenuItem className={menuItem} onSelect={addPhoto}>
                <ImageIcon strokeWidth={1.75} aria-hidden="true" /> Photo
              </DropdownMenuItem>
            ) : null}
            {caps.voice ? (
              <DropdownMenuItem className={menuItem} onSelect={() => add({ kind: "voice", durationSec: 5 })}>
                <Mic strokeWidth={1.75} aria-hidden="true" /> Voice note
              </DropdownMenuItem>
            ) : null}
            {caps.sticker ? (
              <DropdownMenuItem className={menuItem} onSelect={() => add({ kind: "sticker", text: "😂" })}>
                <Smile strokeWidth={1.75} aria-hidden="true" /> Sticker
              </DropdownMenuItem>
            ) : null}
            <DropdownMenuItem className={menuItem} onSelect={() => add({ kind: "date", text: "Today" })}>
              <CalendarDays strokeWidth={1.75} aria-hidden="true" /> Date separator
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <label htmlFor="composer" className="sr-only">
        New message
      </label>
      <TextArea
        id="composer"
        value={text}
        placeholder="Type a message"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key !== "Enter" || e.shiftKey) return
          e.preventDefault()
          const other = e.metaKey || e.ctrlKey
          submit(other ? side !== "me" : side === "me")
        }}
      />
      <p className="text-caption text-muted-foreground">
        Enter adds it. {mod}Enter adds it from the other side. Shift+Enter for a new line.
      </p>
    </div>
  )
}
