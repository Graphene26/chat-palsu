"use client"

import * as React from "react"
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import { SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Copy, GripVertical, MessageSquarePlus, Trash2 } from "lucide-react"
import type { Message, Participant } from "@/types/project"
import { useProjectStore } from "@/store/project"
import { useUiStore } from "@/store/ui"
import { formatTime } from "@/lib/time"
import { cn } from "@/lib/utils"
import { ShellAvatar } from "./ShellAvatar"
import { IconButton } from "./IconButton"
import { editor } from "./actions"
import { messagePreview } from "./message-preview"

function Row({ message, sender, selected, time }: { message: Message; sender?: Participant; selected: boolean; time: string }) {
  const select = useUiStore((s) => s.select)
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: message.id })
  const ref = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    if (selected && document.activeElement?.closest("[data-message-list]")) ref.current?.focus({ preventScroll: true })
    if (selected) ref.current?.scrollIntoView({ block: "nearest" })
  }, [selected])

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn(
        "group relative flex h-10 items-center gap-1 rounded-lg pr-1 transition-colors duration-[var(--dur-fast)]",
        selected ? "bg-primary-soft shadow-[inset_2px_0_0_var(--primary)]" : "hover:bg-accent",
        isDragging && "z-10 bg-card shadow-popover",
      )}
    >
      <button
        ref={setActivatorNodeRef}
        type="button"
        aria-label="Drag to reorder"
        className="flex h-8 w-5 shrink-0 cursor-grab items-center justify-center rounded-md text-text-disabled opacity-0 outline-none group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/40 active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
      </button>
      <button
        ref={ref}
        type="button"
        data-row-select
        aria-current={selected ? "true" : undefined}
        onClick={() => select(message.id)}
        className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
      >
        {message.kind === "date" ? (
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-caption text-muted-foreground" aria-hidden="true">
            ·
          </span>
        ) : sender ? (
          <ShellAvatar person={sender} size={20} />
        ) : null}
        <span className="min-w-0 flex-1">
          <span className={cn("block truncate text-control", message.kind === "date" ? "text-muted-foreground" : "text-foreground")}>
            {messagePreview(message)}
          </span>
        </span>
        <span className="sr-only">{message.kind === "date" ? "Date separator" : sender?.isMe ? "Sent by me" : `Sent by ${sender?.name}`}</span>
        {message.kind !== "date" ? (
          <span className="shrink-0 font-mono text-caption text-muted-foreground group-hover:hidden group-focus-within:hidden">{time}</span>
        ) : null}
      </button>
      <span className="hidden shrink-0 items-center group-hover:flex group-focus-within:flex">
        <IconButton
          size={24}
          label="Duplicate"
          icon={<Copy strokeWidth={1.75} />}
          onClick={() => {
            select(message.id)
            editor.duplicateSelected()
          }}
        />
        <IconButton
          size={24}
          label="Delete"
          tone="destructive"
          icon={<Trash2 strokeWidth={1.75} />}
          onClick={() => {
            select(message.id)
            editor.deleteSelected()
          }}
        />
      </span>
    </li>
  )
}

export function MessageList() {
  const dndId = React.useId()
  const project = useProjectStore((s) => s.project)
  const moveMessage = useProjectStore((s) => s.moveMessage)
  const selectedId = useUiStore((s) => s.selectedId)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )
  const people = new Map(project.participants.map((p) => [p.id, p]))

  function onDragEnd(e: DragEndEvent) {
    if (!e.over || e.active.id === e.over.id) return
    const to = project.messages.findIndex((m) => m.id === e.over!.id)
    moveMessage(String(e.active.id), to)
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!(e.target as HTMLElement).matches("[data-row-select]")) return
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      const delta = e.key === "ArrowDown" ? 1 : -1
      if (e.altKey) editor.moveSelected(delta)
      else editor.selectRelative(delta)
    }
  }

  if (project.messages.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
        <p className="text-body text-muted-foreground">No messages yet.</p>
        <button
          type="button"
          onClick={() => editor.addMessage(false, "Hey")}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-secondary px-3 text-control font-medium outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          <MessageSquarePlus className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Add first message
        </button>
      </div>
    )
  }

  return (
    <DndContext id={dndId} sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <SortableContext items={project.messages.map((m) => m.id)} strategy={verticalListSortingStrategy}>
        <ul data-message-list aria-label="Messages" onKeyDown={onKeyDown} className="flex flex-col gap-0.5 px-2">
          {project.messages.map((m) => (
            <Row
              key={m.id}
              message={m}
              sender={people.get(m.senderId)}
              selected={m.id === selectedId}
              time={formatTime(m.time, project.appearance.timeFormat)}
            />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  )
}
