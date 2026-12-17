"use client"

import type { Project } from "@/types/project"
import { getPlatform } from "@/platforms/registry"
import { DeviceFrame } from "@/platforms/shared/DeviceFrame"

/** The export node. Everything inside is Layer B and styled only by platform CSS. */
export function ChatCanvas({ project, id, onPick }: { project: Project; id?: string; onPick?: (messageId: string | null) => void }) {
  const platform = getPlatform(project.platform)
  const me = project.participants.find((p) => p.isMe)!
  const them = project.participants.find((p) => !p.isMe)!
  const { Renderer } = platform

  return (
    <div
      id={id}
      data-chat-canvas=""
      data-chat-platform={platform.id}
      data-chat-theme={project.chatTheme}
      data-chat-device={project.appearance.device}
      onClick={
        onPick
          ? (e) => {
              const row = (e.target as HTMLElement).closest<HTMLElement>("[data-msg-id]")
              onPick(row?.dataset.msgId ?? null)
            }
          : undefined
      }
    >
      <DeviceFrame device={project.appearance.device} statusBar={project.appearance.statusBar}>
        <Renderer project={project} me={me} them={them} />
      </DeviceFrame>
    </div>
  )
}
