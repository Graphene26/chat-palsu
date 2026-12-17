import type { Participant } from "@/types/project"
import { hashString } from "@/lib/ids"

const PALETTE = ["#7c8b9a", "#8a7f72", "#6f8f7f", "#8b7a96", "#9a7f7f", "#7a8aa0", "#8f8a6a"]

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "?"
  const first = parts[0][0] ?? ""
  const last = parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : ""
  return (first + last).toUpperCase()
}

/** Canvas-side avatar: uploaded picture, or initials on a muted tone derived from the name. */
export function CanvasAvatar({ person, size, className }: { person: Participant; size: number; className?: string }) {
  const style = { width: size, height: size, fontSize: Math.round(size * 0.4) }
  if (person.avatar) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`cv-avatar ${className ?? ""}`} src={person.avatar} alt="" width={size} height={size} style={style} />
  }
  const bg = PALETTE[hashString(person.name || person.id) % PALETTE.length]
  return (
    <span className={`cv-avatar cv-avatar-initials ${className ?? ""}`} style={{ ...style, background: bg }} aria-hidden="true">
      {initials(person.name)}
    </span>
  )
}
