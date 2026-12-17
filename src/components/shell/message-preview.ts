import type { Message } from "@/types/project"
import { formatDuration } from "@/lib/time"

export function messagePreview(m: Message): string {
  switch (m.kind) {
    case "image":
      return m.text ? `Photo: ${m.text}` : "Photo"
    case "voice":
      return `Voice note ${formatDuration(m.durationSec)}`
    case "sticker":
      return `Sticker ${m.text}`
    case "date":
      return m.text || "Date separator"
    default:
      return m.text || "Empty message"
  }
}
