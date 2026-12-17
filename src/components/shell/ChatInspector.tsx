"use client"

import { Moon, Sun } from "lucide-react"
import type { ChatTheme, PlatformId, StatusKind, TimeFormat } from "@/types/project"
import { useProjectStore } from "@/store/project"
import { getPlatform, platforms } from "@/platforms/registry"
import { Field, FieldRow, InspectorSection, SelectInput, SwitchRow, TextInput } from "./fields"
import { SegmentedControl } from "./SegmentedControl"
import { AvatarPicker } from "./AvatarPicker"

const STATUS_LABEL: Record<StatusKind, string> = {
  online: "Online",
  typing: "Typing",
  lastSeen: "Last seen",
  custom: "Custom text",
  none: "Hidden",
}

export function ChatInspector() {
  const project = useProjectStore((s) => s.project)
  const setPlatform = useProjectStore((s) => s.setPlatform)
  const setChatTheme = useProjectStore((s) => s.setChatTheme)
  const setAppearance = useProjectStore((s) => s.setAppearance)
  const updateParticipant = useProjectStore((s) => s.updateParticipant)
  const caps = getPlatform(project.platform).capabilities
  const me = project.participants.find((p) => p.isMe)!
  const them = project.participants.find((p) => !p.isMe)!
  const { appearance } = project
  const statusKind = caps.statusKinds.includes(them.status.kind) ? them.status.kind : caps.statusKinds[0]

  return (
    <div>
      <InspectorSection title="Platform">
        <Field label="Platform" htmlFor="chat-platform">
          <SelectInput id="chat-platform" value={project.platform} onChange={(e) => setPlatform(e.target.value as PlatformId)}>
            {platforms.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </SelectInput>
        </Field>
        <Field label="Chat theme">
          <SegmentedControl<ChatTheme>
            label="Chat theme"
            stretch
            value={project.chatTheme}
            onChange={setChatTheme}
            options={[
              { value: "light", label: "Light", icon: <Sun strokeWidth={1.75} aria-hidden="true" /> },
              { value: "dark", label: "Dark", icon: <Moon strokeWidth={1.75} aria-hidden="true" /> },
            ]}
          />
        </Field>
      </InspectorSection>

      <InspectorSection title="Contact">
        <Field label="Name" htmlFor="them-name">
          <TextInput id="them-name" value={them.name} onChange={(e) => updateParticipant(them.id, { name: e.target.value })} placeholder="Contact name" />
        </Field>
        {caps.handle ? (
          <Field label="Username" htmlFor="them-handle">
            <TextInput id="them-handle" value={them.handle} onChange={(e) => updateParticipant(them.id, { handle: e.target.value.replace(/^@/, "") })} placeholder="username" />
          </Field>
        ) : null}
        <Field label="Picture">
          <AvatarPicker person={them} onChange={(avatar) => updateParticipant(them.id, { avatar })} />
        </Field>
        <FieldRow label="Status" htmlFor="them-status">
          <SelectInput
            id="them-status"
            value={statusKind}
            onChange={(e) => updateParticipant(them.id, { status: { ...them.status, kind: e.target.value as StatusKind } })}
          >
            {caps.statusKinds.map((k) => (
              <option key={k} value={k}>
                {STATUS_LABEL[k]}
              </option>
            ))}
          </SelectInput>
        </FieldRow>
        {statusKind === "lastSeen" || statusKind === "custom" ? (
          <Field label={statusKind === "lastSeen" ? "Last seen text" : "Status text"} htmlFor="them-status-text" helper={statusKind === "lastSeen" ? 'Shown after "last seen", e.g. today at 09:12' : undefined}>
            <TextInput
              id="them-status-text"
              value={them.status.text}
              onChange={(e) => updateParticipant(them.id, { status: { ...them.status, text: e.target.value } })}
            />
          </Field>
        ) : null}
        {caps.verified ? (
          <SwitchRow id="them-verified" label="Verified badge" checked={them.verified} onChange={(verified) => updateParticipant(them.id, { verified })} />
        ) : null}
      </InspectorSection>

      <InspectorSection title="You" defaultOpen={false}>
        <Field label="Your name" htmlFor="me-name" helper="Used in reply quotes and voice notes.">
          <TextInput id="me-name" value={me.name} onChange={(e) => updateParticipant(me.id, { name: e.target.value })} />
        </Field>
        <Field label="Your picture">
          <AvatarPicker person={me} onChange={(avatar) => updateParticipant(me.id, { avatar })} />
        </Field>
      </InspectorSection>

      <InspectorSection title="Conversation">
        <Field label="Time format">
          <SegmentedControl<TimeFormat>
            label="Time format"
            stretch
            value={appearance.timeFormat}
            onChange={(timeFormat) => setAppearance({ timeFormat })}
            options={[
              { value: "24h", label: "24 hour" },
              { value: "12h", label: "12 hour" },
            ]}
          />
        </Field>
        {caps.wallpaper ? (
          <>
            <FieldRow label="Wallpaper" htmlFor="chat-wallpaper">
              <SelectInput id="chat-wallpaper" value={appearance.wallpaper} onChange={(e) => setAppearance({ wallpaper: e.target.value as "default" | "plain" })}>
                <option value="default">Default pattern</option>
                <option value="plain">Plain color</option>
              </SelectInput>
            </FieldRow>
            {appearance.wallpaper === "plain" ? (
              <FieldRow label="Color" htmlFor="chat-wallpaper-color">
                <input
                  id="chat-wallpaper-color"
                  type="color"
                  value={appearance.wallpaperColor}
                  onChange={(e) => setAppearance({ wallpaperColor: e.target.value })}
                  className="h-8 w-12 cursor-pointer rounded-lg border border-input bg-card p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                />
                <span className="font-mono text-caption text-muted-foreground">{appearance.wallpaperColor}</span>
              </FieldRow>
            ) : null}
          </>
        ) : null}
        <SwitchRow id="chat-typing" label="Typing bubble at the end" checked={appearance.showTyping} onChange={(showTyping) => setAppearance({ showTyping })} />
        <SwitchRow id="chat-input" label="Show message input bar" checked={appearance.showInputBar} onChange={(showInputBar) => setAppearance({ showInputBar })} />
      </InspectorSection>
    </div>
  )
}
