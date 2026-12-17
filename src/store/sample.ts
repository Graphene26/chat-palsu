import type { Appearance, Message, Participant, Project } from "@/types/project"

export const ME_ID = "p-me"
export const THEM_ID = "p-them"

export const defaultAppearance: Appearance = {
  device: "iphone",
  statusBar: { time: "9:41", battery: 82, charging: false, carrier: "Carrier" },
  wallpaper: "default",
  wallpaperColor: "#d9d4cc",
  timeFormat: "24h",
  showTyping: false,
  showInputBar: true,
}

export function defaultParticipants(): Participant[] {
  return [
    {
      id: ME_ID,
      name: "You",
      handle: "you",
      avatar: "",
      status: { kind: "none", text: "" },
      verified: false,
      isMe: true,
    },
    {
      id: THEM_ID,
      name: "Sam",
      handle: "sam.sample",
      avatar: "",
      status: { kind: "online", text: "" },
      verified: false,
      isMe: false,
    },
  ]
}

function msg(id: string, senderId: string, partial: Partial<Message>): Message {
  return {
    id,
    senderId,
    kind: "text",
    text: "",
    media: "",
    durationSec: 0,
    time: "09:41",
    receipt: "read",
    reaction: "",
    replyToId: "",
    edited: false,
    ...partial,
  }
}

/** Fixed ids and times so the sample renders identically on server and client. */
export function sampleProject(): Project {
  return {
    id: "sample",
    title: "Sample chat",
    platform: "whatsapp",
    chatTheme: "light",
    appearance: { ...defaultAppearance, statusBar: { ...defaultAppearance.statusBar } },
    participants: defaultParticipants(),
    isSample: true,
    messages: [
      msg("m1", THEM_ID, { kind: "date", text: "Today" }),
      msg("m2", THEM_ID, { text: "Are we still on for Saturday?", time: "09:32" }),
      msg("m3", ME_ID, { text: "Yes! I booked the court for 10.", time: "09:35" }),
      msg("m4", ME_ID, { kind: "voice", durationSec: 7, time: "09:36" }),
      msg("m5", THEM_ID, { text: "Perfect, I'll bring the rackets", time: "09:40", reaction: "👍", replyToId: "m3" }),
      msg("m6", ME_ID, { text: "See you there", time: "09:41", receipt: "delivered" }),
    ],
  }
}

export function blankProject(id: string): Project {
  return {
    id,
    title: "Untitled chat",
    platform: "whatsapp",
    chatTheme: "light",
    appearance: { ...defaultAppearance, statusBar: { ...defaultAppearance.statusBar } },
    participants: defaultParticipants().map((p) => (p.isMe ? p : { ...p, name: "Contact", handle: "contact" })),
    isSample: false,
    messages: [],
  }
}
