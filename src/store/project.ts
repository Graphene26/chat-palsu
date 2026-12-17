import { create } from "zustand"
import { temporal } from "zundo"
import type { Appearance, Message, Participant, PlatformId, Project, ChatTheme } from "@/types/project"
import { newId } from "@/lib/ids"
import { nowTime, shiftTime } from "@/lib/time"
import { blankProject, sampleProject } from "./sample"

export interface ProjectState {
  project: Project
  setTitle: (title: string) => void
  setPlatform: (platform: PlatformId) => void
  setChatTheme: (theme: ChatTheme) => void
  setAppearance: (patch: Partial<Appearance>) => void
  setStatusBar: (patch: Partial<Appearance["statusBar"]>) => void
  updateParticipant: (id: string, patch: Partial<Participant>) => void
  addMessage: (partial: Partial<Message>, afterId?: string | null) => string
  updateMessage: (id: string, patch: Partial<Message>) => void
  removeMessage: (id: string) => void
  duplicateMessage: (id: string) => string | null
  moveMessage: (id: string, toIndex: number) => void
  swapSender: (id: string) => void
  replaceMessages: (messages: Message[]) => void
  /** Replaces the whole project without creating an undo step. */
  loadProject: (project: Project) => void
  newBlank: () => void
  loadSample: () => void
}

export function emptyMessage(partial: Partial<Message> = {}): Message {
  return {
    id: newId(),
    senderId: "",
    kind: "text",
    text: "",
    media: "",
    durationSec: 0,
    time: nowTime(),
    receipt: "read",
    reaction: "",
    replyToId: "",
    edited: false,
    ...partial,
  }
}

function touch(project: Project, patch: Partial<Project>): Project {
  return { ...project, ...patch, isSample: patch.isSample ?? project.isSample }
}

export const useProjectStore = create<ProjectState>()(
  temporal(
    (set, get) => ({
      project: sampleProject(),

      setTitle: (title) => set((s) => ({ project: touch(s.project, { title }) })),
      setPlatform: (platform) => set((s) => ({ project: touch(s.project, { platform }) })),
      setChatTheme: (chatTheme) => set((s) => ({ project: touch(s.project, { chatTheme }) })),
      setAppearance: (patch) =>
        set((s) => ({ project: touch(s.project, { appearance: { ...s.project.appearance, ...patch } }) })),
      setStatusBar: (patch) =>
        set((s) => ({
          project: touch(s.project, {
            appearance: { ...s.project.appearance, statusBar: { ...s.project.appearance.statusBar, ...patch } },
          }),
        })),

      updateParticipant: (id, patch) =>
        set((s) => ({
          project: touch(s.project, {
            participants: s.project.participants.map((p) => (p.id === id ? { ...p, ...patch } : p)),
          }),
        })),

      addMessage: (partial, afterId) => {
        const { project } = get()
        const last = project.messages.filter((m) => m.kind !== "date").at(-1)
        const message = emptyMessage({
          senderId: project.participants.find((p) => !p.isMe)?.id ?? "",
          time: last ? shiftTime(last.time, 1) : nowTime(),
          ...partial,
        })
        const messages = [...project.messages]
        const idx = afterId ? messages.findIndex((m) => m.id === afterId) : -1
        if (idx >= 0) messages.splice(idx + 1, 0, message)
        else messages.push(message)
        set({ project: touch(project, { messages }) })
        return message.id
      },

      updateMessage: (id, patch) =>
        set((s) => ({
          project: touch(s.project, {
            messages: s.project.messages.map((m) => (m.id === id ? { ...m, ...patch } : m)),
          }),
        })),

      removeMessage: (id) =>
        set((s) => ({
          project: touch(s.project, {
            messages: s.project.messages
              .filter((m) => m.id !== id)
              .map((m) => (m.replyToId === id ? { ...m, replyToId: "" } : m)),
          }),
        })),

      duplicateMessage: (id) => {
        const { project } = get()
        const idx = project.messages.findIndex((m) => m.id === id)
        if (idx < 0) return null
        const copy = { ...project.messages[idx], id: newId() }
        const messages = [...project.messages]
        messages.splice(idx + 1, 0, copy)
        set({ project: touch(project, { messages }) })
        return copy.id
      },

      moveMessage: (id, toIndex) => {
        const { project } = get()
        const from = project.messages.findIndex((m) => m.id === id)
        if (from < 0) return
        const to = Math.max(0, Math.min(project.messages.length - 1, toIndex))
        if (from === to) return
        const messages = [...project.messages]
        const [item] = messages.splice(from, 1)
        messages.splice(to, 0, item)
        set({ project: touch(project, { messages }) })
      },

      swapSender: (id) => {
        const { project } = get()
        const me = project.participants.find((p) => p.isMe)
        const them = project.participants.find((p) => !p.isMe)
        if (!me || !them) return
        set({
          project: touch(project, {
            messages: project.messages.map((m) =>
              m.id === id && m.kind !== "date" ? { ...m, senderId: m.senderId === me.id ? them.id : me.id } : m,
            ),
          }),
        })
      },

      replaceMessages: (messages) => set((s) => ({ project: touch(s.project, { messages }) })),

      loadProject: (project) => {
        const t = useProjectStore.temporal.getState()
        t.pause()
        set({ project })
        t.resume()
        t.clear()
      },

      newBlank: () => set({ project: blankProject(newId()) }),
      loadSample: () => set({ project: sampleProject() }),
    }),
    {
      partialize: (state) => ({ project: state.project }),
      equality: (a, b) => a.project === b.project,
      limit: 100,
      // Group rapid edits (typing in a field) into one undo step.
      handleSet: (handleSet) => {
        let timer: ReturnType<typeof setTimeout> | undefined
        return (...args: Parameters<typeof handleSet>) => {
          if (!timer) handleSet(...args)
          clearTimeout(timer)
          timer = setTimeout(() => {
            timer = undefined
          }, 400)
        }
      },
    },
  ),
)

export const selectMe = (s: ProjectState) => s.project.participants.find((p) => p.isMe)!
export const selectThem = (s: ProjectState) => s.project.participants.find((p) => !p.isMe)!
