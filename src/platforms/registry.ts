import type { PlatformId } from "@/types/project"
import type { PlatformDef } from "./types"
import { WhatsAppRenderer } from "./whatsapp/Renderer"
import { WhatsAppLogo } from "./whatsapp/icons"
import "./shared/canvas.css"
import "./whatsapp/whatsapp.css"

export const platforms: PlatformDef[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    blurb: "1:1 chat with ticks, voice notes, replies and reactions",
    Logo: WhatsAppLogo,
    Renderer: WhatsAppRenderer,
    capabilities: {
      receipts: ["sent", "delivered", "read"],
      receiptLabels: { sent: "Sent", delivered: "Delivered", read: "Read" },
      reactions: true,
      reply: true,
      voice: true,
      image: true,
      sticker: true,
      handle: false,
      verified: true,
      wallpaper: true,
      statusKinds: ["online", "typing", "lastSeen", "custom", "none"],
    },
  },
]

export function getPlatform(id: PlatformId): PlatformDef {
  return platforms.find((p) => p.id === id) ?? platforms[0]
}
