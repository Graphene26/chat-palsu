import type { Message, Participant } from "@/types/project"
import type { RendererProps } from "../types"
import { CanvasAvatar } from "../shared/CanvasAvatar"
import { groupMessages, waveform } from "../shared/grouping"
import { formatDuration, formatTime } from "@/lib/time"
import { hashString } from "@/lib/ids"
import {
  ImageGlyph,
  WaBack,
  WaCamera,
  WaDoubleTick,
  WaMic,
  WaMicSolid,
  WaPhone,
  WaPlay,
  WaPlus,
  WaSticker,
  WaTick,
  WaVerified,
  WaVideo,
} from "./icons"

function statusText(person: Participant): string {
  const { kind, text } = person.status
  if (kind === "online") return "online"
  if (kind === "typing") return "typing..."
  if (kind === "lastSeen") return `last seen ${text || "recently"}`
  if (kind === "custom") return text
  return ""
}

function Receipt({ message }: { message: Message }) {
  if (message.receipt === "sent") return <span className="wa-tick"><WaTick /></span>
  return (
    <span className={`wa-tick ${message.receipt === "read" ? "wa-tick-read" : ""}`}>
      <WaDoubleTick />
    </span>
  )
}

function Meta({ message, mine, time, overlay }: { message: Message; mine: boolean; time: string; overlay?: boolean }) {
  return (
    <span className={`wa-meta ${overlay ? "wa-meta-overlay" : ""}`}>
      {message.edited ? <span className="wa-edited">Edited</span> : null}
      <span>{time}</span>
      {mine ? <Receipt message={message} /> : null}
    </span>
  )
}

function Tail({ mine }: { mine: boolean }) {
  return mine ? (
    <svg className="wa-tail wa-tail-out" width="8" height="13" viewBox="0 0 8 13" aria-hidden="true">
      <path d="M0 0v13L6.9 2.6C7.7 1.5 7 0 5.6 0Z" />
    </svg>
  ) : (
    <svg className="wa-tail wa-tail-in" width="8" height="13" viewBox="0 0 8 13" aria-hidden="true">
      <path d="M8 0v13L1.1 2.6C.3 1.5 1 0 2.4 0Z" />
    </svg>
  )
}

function Quote({ target, me, them }: { target: Message; me: Participant; them: Participant }) {
  const author = target.senderId === me.id ? me : them
  const preview =
    target.kind === "image" ? `Photo${target.text ? `: ${target.text}` : ""}` : target.kind === "voice" ? `Voice message (${formatDuration(target.durationSec)})` : target.text
  return (
    <span className={`wa-quote ${author.isMe ? "wa-quote-me" : "wa-quote-them"}`}>
      <span className="wa-quote-name">{author.isMe ? "You" : author.name}</span>
      <span className="wa-quote-text">{preview}</span>
    </span>
  )
}

function Voice({ message, sender, mine, time }: { message: Message; sender: Participant; mine: boolean; time: string }) {
  const bars = waveform(hashString(message.id), 30)
  return (
    <span className="wa-voice">
      <span className="wa-voice-play"><WaPlay /></span>
      <span className="wa-voice-body">
        <span className="wa-wave">
          <span className="wa-wave-dot" />
          {bars.map((h, i) => (
            <span key={i} className="wa-wave-bar" style={{ height: `${Math.round(h * 22)}px` }} />
          ))}
        </span>
        <span className="wa-voice-foot">
          <span>{formatDuration(message.durationSec)}</span>
          <Meta message={message} mine={mine} time={time} />
        </span>
      </span>
      <span className="wa-voice-avatar">
        <CanvasAvatar person={sender} size={44} />
        <span className="wa-voice-mic"><WaMicSolid /></span>
      </span>
    </span>
  )
}

export function WhatsAppRenderer({ project, me, them }: RendererProps) {
  const { appearance } = project
  const fmt = (t: string) => formatTime(t, appearance.timeFormat)
  const byId = new Map(project.messages.map((m) => [m.id, m]))
  const status = statusText(them)
  const wallpaperStyle = appearance.wallpaper === "plain" ? { background: appearance.wallpaperColor } : undefined

  return (
    <>
      <header className="wa-header">
        <span className="wa-icon-btn"><WaBack /></span>
        <CanvasAvatar person={them} size={38} />
        <span className="wa-header-text">
          <span className="wa-header-name">
            <span className="wa-name-text">{them.name || "Contact"}</span>
            {them.verified ? <WaVerified /> : null}
          </span>
          {status ? <span className="wa-header-status">{status}</span> : null}
        </span>
        <span className="wa-header-actions">
          <WaVideo />
          <WaPhone />
        </span>
      </header>

      <div data-chat-body className={`wa-body ${appearance.wallpaper === "plain" ? "" : "wa-wallpaper"}`} style={wallpaperStyle}>
        <div className="wa-list">
          {groupMessages(project.messages).map(({ message, first, last }) => {
            if (message.kind === "date") {
              return (
                <div key={message.id} className="wa-row wa-row-date" data-msg-id={message.id}>
                  <span className="wa-date">{message.text || "Today"}</span>
                </div>
              )
            }
            const mine = message.senderId === me.id
            const sender = mine ? me : them
            const time = fmt(message.time)
            const reply = message.replyToId ? byId.get(message.replyToId) : undefined
            const rowClass = `wa-row ${mine ? "wa-row-out" : "wa-row-in"} ${first ? "wa-first" : ""} ${last ? "wa-last" : ""} ${message.reaction ? "wa-has-reaction" : ""}`

            if (message.kind === "sticker") {
              return (
                <div key={message.id} className={rowClass} data-msg-id={message.id}>
                  <span className="wa-sticker">
                    <span className="wa-sticker-glyph">{message.text || "🙂"}</span>
                    <Meta message={message} mine={mine} time={time} overlay />
                  </span>
                  {message.reaction ? <span className="wa-reaction">{message.reaction}</span> : null}
                </div>
              )
            }

            return (
              <div key={message.id} className={rowClass} data-msg-id={message.id}>
                <span className={`wa-bubble ${message.kind === "image" ? "wa-bubble-media" : ""} ${message.kind === "voice" ? "wa-bubble-voice" : ""}`}>
                  {first ? <Tail mine={mine} /> : null}
                  {reply ? <Quote target={reply} me={me} them={them} /> : null}
                  {message.kind === "image" ? (
                    <span className="wa-media">
                      {message.media ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={message.media} alt="" width={260} height={200} className="wa-media-img" />
                      ) : (
                        <span className="cv-img-placeholder wa-media-img"><ImageGlyph /></span>
                      )}
                      {!message.text ? <Meta message={message} mine={mine} time={time} overlay /> : null}
                    </span>
                  ) : null}
                  {message.kind === "voice" ? <Voice message={message} sender={sender} mine={mine} time={time} /> : null}
                  {(message.kind === "text" || (message.kind === "image" && message.text)) && (
                    <span className="wa-text">
                      {message.text}
                      <span className="wa-meta-spacer" aria-hidden="true">
                        <Meta message={message} mine={mine} time={time} />
                      </span>
                      <Meta message={message} mine={mine} time={time} />
                    </span>
                  )}
                </span>
                {message.reaction ? <span className="wa-reaction">{message.reaction}</span> : null}
              </div>
            )
          })}
          {appearance.showTyping ? (
            <div className="wa-row wa-row-in wa-first wa-last">
              <span className="wa-bubble wa-typing">
                <Tail mine={false} />
                <span className="wa-typing-dot" />
                <span className="wa-typing-dot" />
                <span className="wa-typing-dot" />
              </span>
            </div>
          ) : null}
        </div>
      </div>

      {appearance.showInputBar ? (
        <footer className="wa-input">
          <WaPlus />
          <span className="wa-input-field">
            <span className="wa-input-sticker"><WaSticker /></span>
          </span>
          <WaCamera />
          <WaMic />
        </footer>
      ) : null}
    </>
  )
}
