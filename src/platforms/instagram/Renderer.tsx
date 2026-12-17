import type { Message, Participant } from "@/types/project"
import type { RendererProps } from "../types"
import { DmRenderer, type DmConfig } from "../shared/DmRenderer"
import { CanvasAvatar } from "../shared/CanvasAvatar"
import { BlueCheck, CameraFilled, Chevron, GalleryOutline, MicOutline, PhoneOutline, StickerOutline, VideoOutline } from "../shared/glyphs"

function statusText(p: Participant): string {
  const { kind, text } = p.status
  if (kind === "online") return "Active now"
  if (kind === "typing") return "Typing..."
  if (kind === "lastSeen") return `Active ${text || "5m ago"}`
  if (kind === "custom") return text
  return p.handle
}

function Header({ them }: { them: Participant }) {
  const status = statusText(them)
  return (
    <header className="ig-header">
      <span className="ig-back">
        <Chevron />
      </span>
      <span className="ig-avatar-wrap">
        <CanvasAvatar person={them} size={34} />
        {them.status.kind === "online" ? <span className="ig-online-dot" /> : null}
      </span>
      <span className="ig-title">
        <span className="ig-name">
          <span className="ig-name-text">{them.name || "Contact"}</span>
          {them.verified ? <BlueCheck /> : null}
        </span>
        {status ? <span className="ig-sub">{status}</span> : null}
      </span>
      <span className="ig-actions">
        <PhoneOutline />
        <VideoOutline />
      </span>
    </header>
  )
}

function InputBar() {
  return (
    <footer className="ig-input">
      <span className="ig-input-field">
        <span className="ig-camera">
          <CameraFilled />
        </span>
        <span className="ig-placeholder">Message...</span>
        <span className="ig-input-icons">
          <MicOutline />
          <GalleryOutline />
          <StickerOutline />
        </span>
      </span>
    </footer>
  )
}

const config: DmConfig = {
  avatarMode: "lastIncoming",
  avatarSize: 28,
  receiptText: (m: Message) => (m.receipt === "read" ? "Seen" : "Sent"),
  Header,
  InputBar,
}

export function InstagramRenderer(props: RendererProps) {
  return <DmRenderer {...props} config={config} />
}

export const InstagramLogo = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <defs>
      <linearGradient id="ig-logo-g" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#f9a63b" />
        <stop offset="0.5" stopColor="#e1306c" />
        <stop offset="1" stopColor="#7b3fe4" />
      </linearGradient>
    </defs>
    <rect x="0.5" y="0.5" width="15" height="15" rx="4.5" fill="url(#ig-logo-g)" />
    <rect x="3.5" y="3.5" width="9" height="9" rx="3" fill="none" stroke="#fff" strokeWidth="1.3" />
    <circle cx="8" cy="8" r="2.2" fill="none" stroke="#fff" strokeWidth="1.3" />
    <circle cx="11.4" cy="4.6" r="0.7" fill="#fff" />
  </svg>
)
