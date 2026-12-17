import type { Message, Participant } from "@/types/project"
import type { RendererProps } from "../types"
import { DmRenderer, type DmConfig } from "../shared/DmRenderer"
import { CanvasAvatar } from "../shared/CanvasAvatar"
import { AtSign, BlueCheck, Chevron, Flag, GalleryOutline, MicOutline, MoreDots, SmileOutline } from "../shared/glyphs"

function statusText(p: Participant): string {
  const { kind, text } = p.status
  if (kind === "online") return "Active now"
  if (kind === "typing") return "Typing..."
  if (kind === "lastSeen") return `Active ${text || "1h ago"}`
  if (kind === "custom") return text
  return p.handle ? `@${p.handle}` : ""
}

function Header({ them }: { them: Participant }) {
  const status = statusText(them)
  return (
    <header className="tt-header">
      <span className="tt-back">
        <Chevron />
      </span>
      <span className="tt-center">
        <span className="tt-avatar-wrap">
          <CanvasAvatar person={them} size={36} />
          {them.status.kind === "online" ? <span className="tt-online-dot" /> : null}
        </span>
        <span className="tt-title">
          <span className="tt-name">
            <span className="tt-name-text">{them.name || "Contact"}</span>
            {them.verified ? <BlueCheck /> : null}
          </span>
          {status ? <span className="tt-sub">{status}</span> : null}
        </span>
      </span>
      <span className="tt-actions">
        <Flag />
        <MoreDots />
      </span>
    </header>
  )
}

function InputBar() {
  return (
    <footer className="tt-input">
      <span className="tt-input-field">
        <span className="tt-placeholder">Send a message...</span>
        <span className="tt-input-icons">
          <SmileOutline size={22} />
          <AtSign size={22} />
          <GalleryOutline size={22} />
        </span>
      </span>
      <span className="tt-mic">
        <MicOutline />
      </span>
    </footer>
  )
}

const config: DmConfig = {
  avatarMode: "firstBoth",
  avatarSize: 40,
  receiptText: (m: Message) => (m.receipt === "read" ? "Seen" : "Sent"),
  Header,
  InputBar,
}

export function TikTokRenderer(props: RendererProps) {
  return <DmRenderer {...props} config={config} />
}

export const TikTokLogo = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <rect width="16" height="16" rx="4" fill="#111" />
    <path d="M9.6 3.2v6.4a2.1 2.1 0 1 1-1.6-2" fill="none" stroke="#25f4ee" strokeWidth="1.5" strokeLinecap="round" transform="translate(-0.5 -0.4)" />
    <path d="M9.6 3.2v6.4a2.1 2.1 0 1 1-1.6-2" fill="none" stroke="#fe2c55" strokeWidth="1.5" strokeLinecap="round" transform="translate(0.5 0.4)" />
    <path d="M9.6 3.2v6.4a2.1 2.1 0 1 1-1.6-2M9.6 3.2c.3 1.3 1.3 2.2 2.6 2.3" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)
