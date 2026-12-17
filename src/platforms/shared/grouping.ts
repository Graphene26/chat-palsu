import type { Message } from "@/types/project"

export interface GroupedMessage {
  message: Message
  /** First message of a run from the same sender (date chips break runs). */
  first: boolean
  /** Last message of a run from the same sender. */
  last: boolean
}

export function groupMessages(messages: Message[]): GroupedMessage[] {
  return messages.map((message, i) => {
    const prev = messages[i - 1]
    const next = messages[i + 1]
    const same = (other?: Message) => !!other && other.kind !== "date" && other.senderId === message.senderId
    if (message.kind === "date") return { message, first: true, last: true }
    return { message, first: !same(prev), last: !same(next) }
  })
}

/** Deterministic waveform bar heights (0..1) for a voice message. */
export function waveform(seed: number, bars: number): number[] {
  const out: number[] = []
  let x = seed || 1
  for (let i = 0; i < bars; i++) {
    x = (x * 1103515245 + 12345) & 0x7fffffff
    const r = (x % 1000) / 1000
    const envelope = 0.45 + 0.55 * Math.sin((Math.PI * (i + 1)) / (bars + 1))
    out.push(Math.max(0.15, Math.min(1, r * envelope + 0.12)))
  }
  return out
}
