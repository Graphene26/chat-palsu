export type PlatformId = "whatsapp" | "instagram" | "tiktok"
export type ChatTheme = "light" | "dark"
export type DeviceKind = "iphone" | "android" | "none"
export type Receipt = "sent" | "delivered" | "read"
export type MessageKind = "text" | "image" | "voice" | "sticker" | "date"
export type StatusKind = "online" | "lastSeen" | "typing" | "custom" | "none"
export type TimeFormat = "24h" | "12h"

export interface ParticipantStatus {
  kind: StatusKind
  /** Free text for "custom", or the time part for "lastSeen" (e.g. "today at 09:12"). */
  text: string
}

export interface Participant {
  id: string
  name: string
  handle: string
  /** Data URL of an uploaded picture. Empty means initials are shown. */
  avatar: string
  status: ParticipantStatus
  verified: boolean
  isMe: boolean
}

export interface Message {
  id: string
  senderId: string
  kind: MessageKind
  /** Body for text, caption for image, emoji for sticker, label for date. */
  text: string
  /** Data URL for image messages. Empty shows a neutral placeholder. */
  media: string
  durationSec: number
  /** 24h "HH:mm". Formatted per project on render. */
  time: string
  receipt: Receipt
  reaction: string
  replyToId: string
  edited: boolean
}

export interface StatusBarSettings {
  time: string
  battery: number
  charging: boolean
  carrier: string
}

export interface Appearance {
  device: DeviceKind
  statusBar: StatusBarSettings
  wallpaper: "default" | "plain"
  wallpaperColor: string
  timeFormat: TimeFormat
  showTyping: boolean
  showInputBar: boolean
}

export interface Project {
  id: string
  title: string
  platform: PlatformId
  chatTheme: ChatTheme
  appearance: Appearance
  /** v1 is 1:1 chat: exactly one participant with isMe and one without. */
  participants: Participant[]
  messages: Message[]
  isSample: boolean
}
