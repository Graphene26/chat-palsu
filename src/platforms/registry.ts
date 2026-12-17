import type { PlatformId } from "@/types/project"
import type { PlatformDef } from "./types"
import { WhatsAppRenderer } from "./whatsapp/Renderer"
import { WhatsAppLogo } from "./whatsapp/icons"
import "./shared/canvas.css"
import "./whatsapp/whatsapp.css"
import "./shared/dm.css"
import "./instagram/instagram.css"
import "./tiktok/tiktok.css"
import { InstagramLogo, InstagramRenderer } from "./instagram/Renderer"
import { TikTokLogo, TikTokRenderer } from "./tiktok/Renderer"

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
  {
    id: "instagram",
    name: "Instagram",
    blurb: "Direct messages with gradient bubbles, Seen and reactions",
    Logo: InstagramLogo,
    Renderer: InstagramRenderer,
    capabilities: {
      receipts: ["sent", "read"],
      receiptLabels: { sent: "Sent", delivered: "Sent", read: "Seen" },
      reactions: true,
      reply: true,
      voice: true,
      image: true,
      sticker: true,
      handle: true,
      verified: true,
      wallpaper: false,
      statusKinds: ["online", "typing", "lastSeen", "custom", "none"],
    },
  },
  {
    id: "tiktok",
    name: "TikTok",
    blurb: "Direct messages with avatars, Sent and Seen",
    Logo: TikTokLogo,
    Renderer: TikTokRenderer,
    capabilities: {
      receipts: ["sent", "read"],
      receiptLabels: { sent: "Sent", delivered: "Sent", read: "Seen" },
      reactions: true,
      reply: true,
      voice: true,
      image: true,
      sticker: true,
      handle: true,
      verified: true,
      wallpaper: false,
      statusKinds: ["online", "typing", "lastSeen", "custom", "none"],
    },
  },
]

export function getPlatform(id: PlatformId): PlatformDef {
  return platforms.find((p) => p.id === id) ?? platforms[0]
}
