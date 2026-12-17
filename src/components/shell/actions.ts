"use client"

import { useProjectStore } from "@/store/project"
import { useUiStore } from "@/store/ui"

/** Editor commands shared by the toolbar, menus and keyboard shortcuts. */
export const editor = {
  addMessage(senderIsMe?: boolean, text = "") {
    const { project, addMessage } = useProjectStore.getState()
    const { selectedId, select } = useUiStore.getState()
    const me = project.participants.find((p) => p.isMe)!
    const them = project.participants.find((p) => !p.isMe)!
    const selected = project.messages.find((m) => m.id === selectedId)
    const isMe = senderIsMe ?? (selected ? selected.senderId !== me.id : false)
    const id = addMessage({ senderId: isMe ? me.id : them.id, text: text || (isMe ? "New message" : "New reply") }, selectedId)
    select(id)
    return id
  },
  swapSelected() {
    const id = useUiStore.getState().selectedId
    if (id) useProjectStore.getState().swapSender(id)
  },
  duplicateSelected() {
    const id = useUiStore.getState().selectedId
    if (!id) return
    const copy = useProjectStore.getState().duplicateMessage(id)
    if (copy) useUiStore.getState().select(copy)
  },
  deleteSelected() {
    const { selectedId, select } = useUiStore.getState()
    if (!selectedId) return
    const { project, removeMessage } = useProjectStore.getState()
    const idx = project.messages.findIndex((m) => m.id === selectedId)
    removeMessage(selectedId)
    const rest = useProjectStore.getState().project.messages
    select(rest[Math.min(idx, rest.length - 1)]?.id ?? null)
  },
  moveSelected(delta: number) {
    const { selectedId } = useUiStore.getState()
    if (!selectedId) return
    const { project, moveMessage } = useProjectStore.getState()
    const idx = project.messages.findIndex((m) => m.id === selectedId)
    moveMessage(selectedId, idx + delta)
  },
  selectRelative(delta: number) {
    const { selectedId, select } = useUiStore.getState()
    const { messages } = useProjectStore.getState().project
    if (messages.length === 0) return
    const idx = messages.findIndex((m) => m.id === selectedId)
    const next = idx < 0 ? (delta > 0 ? 0 : messages.length - 1) : Math.max(0, Math.min(messages.length - 1, idx + delta))
    select(messages[next].id)
  },
  undo() {
    useProjectStore.temporal.getState().undo()
  },
  redo() {
    useProjectStore.temporal.getState().redo()
  },
}
