import type { ComponentType } from "react"
import type { Message, Participant } from "@/types/project"
import type { RendererProps } from "../types"
import { CanvasAvatar } from "./CanvasAvatar"
import { groupMessages, waveform } from "./grouping"
import { ImageGlyph, PlayFilled } from "./glyphs"
import { formatDuration } from "@/lib/time"
import { hashString } from "@/lib/ids"

export interface DmConfig {
  /** Which messages show the sender avatar beside them. */
  avatarMode: "lastIncoming" | "firstBoth"
  avatarSize: number
  receiptText: (m: Message) => string
  Header: ComponentType<{ them: Participant }>
  InputBar: ComponentType
}

function preview(m: Message): string {
  if (m.kind === "image") return m.text || "Photo"
  if (m.kind === "voice") return `Voice message ${formatDuration(m.durationSec)}`
  return m.text
}

/** Shared layout for Instagram-style and TikTok-style DM threads. Platform CSS gives it the look. */
export function DmRenderer({ project, me, them, config }: RendererProps & { config: DmConfig }) {
  const { Header, InputBar, avatarMode, avatarSize, receiptText } = config
  const byId = new Map(project.messages.map((m) => [m.id, m]))
  const lastOutId = [...project.messages].reverse().find((m) => m.kind !== "date" && m.senderId === me.id)?.id
  const lastMsg = project.messages.filter((m) => m.kind !== "date").at(-1)

  return (
    <>
      <Header them={them} />
      <div data-chat-body className="dm-body">
        <div className="dm-list">
          {groupMessages(project.messages).map(({ message, first, last }) => {
            if (message.kind === "date") {
              return (
                <div key={message.id} className="dm-row-date" data-msg-id={message.id}>
                  <span className="dm-date">{message.text || "Today"}</span>
                </div>
              )
            }
            const mine = message.senderId === me.id
            const sender = mine ? me : them
            const showAvatar = avatarMode === "firstBoth" ? first : !mine && last
            const reply = message.replyToId ? byId.get(message.replyToId) : undefined
            const replyAuthorIsMe = reply?.senderId === me.id
            const replyLabel = reply
              ? mine
                ? replyAuthorIsMe
                  ? "You replied to yourself"
                  : `You replied to ${them.name || "them"}`
                : replyAuthorIsMe
                  ? "Replied to you"
                  : "Replied"
              : ""
            const bubbleless = message.kind === "sticker" || message.kind === "image"
            const rowClass = [
              "dm-row",
              mine ? "dm-out" : "dm-in",
              first ? "dm-first" : "",
              last ? "dm-last" : "",
              message.reaction ? "dm-has-reaction" : "",
            ].join(" ")

            return (
              <div key={message.id} className={rowClass} data-msg-id={message.id}>
                <span className="dm-stack">
                  {reply ? (
                    <>
                      <span className="dm-reply-label">{replyLabel}</span>
                      <span className="dm-quote">{preview(reply)}</span>
                    </>
                  ) : null}
                  {message.kind === "text" ? (
                    <span className="dm-bubble">{message.text}</span>
                  ) : message.kind === "image" ? (
                    <span className="dm-media">
                      {message.media ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={message.media} alt="" width={220} height={280} className="dm-media-img" />
                      ) : (
                        <span className="cv-img-placeholder dm-media-img">
                          <ImageGlyph />
                        </span>
                      )}
                      {message.text ? <span className="dm-bubble dm-caption">{message.text}</span> : null}
                    </span>
                  ) : message.kind === "voice" ? (
                    <span className="dm-bubble dm-voice">
                      <span className="dm-voice-play">
                        <PlayFilled />
                      </span>
                      <span className="dm-wave">
                        {waveform(hashString(message.id), 26).map((h, i) => (
                          <span key={i} className="dm-wave-bar" style={{ height: `${Math.round(h * 20)}px` }} />
                        ))}
                      </span>
                      <span className="dm-voice-time">{formatDuration(message.durationSec)}</span>
                    </span>
                  ) : (
                    <span className="dm-sticker">{message.text || "🙂"}</span>
                  )}
                  {message.reaction ? <span className={`dm-reaction ${bubbleless ? "dm-reaction-media" : ""}`}>{message.reaction}</span> : null}
                </span>
                <span className="dm-avatar-slot" style={{ width: avatarSize }}>
                  {showAvatar ? <CanvasAvatar person={sender} size={avatarSize} /> : null}
                </span>
                {message.id === lastOutId && lastMsg?.id === message.id ? <span className="dm-receipt">{receiptText(message)}</span> : null}
              </div>
            )
          })}
          {project.appearance.showTyping ? (
            <div className="dm-row dm-in dm-first dm-last">
              <span className="dm-stack">
                <span className="dm-bubble dm-typing">
                  <span className="dm-typing-dot" />
                  <span className="dm-typing-dot" />
                  <span className="dm-typing-dot" />
                </span>
              </span>
              <span className="dm-avatar-slot" style={{ width: avatarSize }}>
                <CanvasAvatar person={them} size={avatarSize} />
              </span>
            </div>
          ) : null}
        </div>
      </div>
      {project.appearance.showInputBar ? <InputBar /> : null}
    </>
  )
}
