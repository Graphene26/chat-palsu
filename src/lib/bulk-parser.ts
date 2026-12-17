import type { Message, MessageKind } from "@/types/project"
import { formatDuration, normalizeTime } from "./time"

/**
 * Plain-text script format for writing a whole chat at once:
 *
 *   -- Today --
 *   them: Are we still on for Saturday? @09:32
 *   me: [voice 0:07] @09:36
 *   me: [photo] Look at this
 *   them: [sticker 😂]
 *
 * Lines without a prefix continue the previous message on a new line.
 */

export interface ParsedLine {
  kind: MessageKind
  side: "me" | "them"
  text: string
  time: string | null
  durationSec: number
}

export interface ParseError {
  line: number
  message: string
}

export interface ParseResult {
  items: ParsedLine[]
  errors: ParseError[]
}

const DATE_RE = /^-{2,}\s*(.*?)\s*-{2,}$/
const SPEAKER_RE = /^(me|them)\s*:\s?(.*)$/i
const TIME_RE = /\s+@(\d{1,2}:\d{2})\s*$/
const TOKEN_RE = /^\[(image|photo|voice|sticker)(?:\s+([^\]]*))?\]\s*(.*)$/i

function parseDuration(value: string | undefined): number | null {
  if (!value) return 5
  const m = value.trim().match(/^(\d+):(\d{2})$/)
  if (m) return Number(m[1]) * 60 + Number(m[2])
  const s = value.trim().match(/^(\d+)s?$/)
  return s ? Number(s[1]) : null
}

export function parseScript(script: string): ParseResult {
  const items: ParsedLine[] = []
  const errors: ParseError[] = []
  const lines = script.replace(/\r\n?/g, "\n").split("\n")

  lines.forEach((raw, i) => {
    const lineNo = i + 1
    const line = raw.trim()
    if (!line) return

    const date = line.match(DATE_RE)
    if (date) {
      items.push({ kind: "date", side: "them", text: date[1] || "Today", time: null, durationSec: 0 })
      return
    }

    const speaker = line.match(SPEAKER_RE)
    if (!speaker) {
      const prev = items.at(-1)
      if (prev && prev.kind === "text") {
        prev.text += `\n${line}`
      } else {
        errors.push({ line: lineNo, message: `Line ${lineNo}: start it with "me:", "them:" or "-- Today --".` })
      }
      return
    }

    const side = speaker[1].toLowerCase() as "me" | "them"
    let body = speaker[2]
    let time: string | null = null
    const t = body.match(TIME_RE)
    if (t) {
      const norm = normalizeTime(t[1])
      if (!norm) errors.push({ line: lineNo, message: `Line ${lineNo}: "${t[1]}" is not a valid time.` })
      time = norm
      body = body.slice(0, t.index).trimEnd()
    }

    const token = body.match(TOKEN_RE)
    if (token) {
      const tag = token[1].toLowerCase()
      if (tag === "voice") {
        const d = parseDuration(token[2])
        if (d === null) errors.push({ line: lineNo, message: `Line ${lineNo}: write the voice length like [voice 0:07].` })
        items.push({ kind: "voice", side, text: "", time, durationSec: d ?? 5 })
      } else if (tag === "sticker") {
        items.push({ kind: "sticker", side, text: (token[2] || token[3] || "🙂").trim(), time, durationSec: 0 })
      } else {
        items.push({ kind: "image", side, text: (token[2] ? `${token[2]} ${token[3]}` : token[3]).trim(), time, durationSec: 0 })
      }
      return
    }

    if (!body) {
      errors.push({ line: lineNo, message: `Line ${lineNo}: the message is empty.` })
      return
    }
    items.push({ kind: "text", side, text: body, time, durationSec: 0 })
  })

  return { items, errors }
}

export function serializeScript(messages: Message[], meId: string): string {
  return messages
    .map((m) => {
      if (m.kind === "date") return `-- ${m.text || "Today"} --`
      const side = m.senderId === meId ? "me" : "them"
      let body: string
      if (m.kind === "voice") body = `[voice ${formatDuration(m.durationSec)}]`
      else if (m.kind === "sticker") body = `[sticker ${m.text}]`
      else if (m.kind === "image") body = m.text ? `[photo] ${m.text}` : "[photo]"
      else body = m.text
      // Continuation lines must not look like a new speaker line.
      const [first, ...rest] = body.split("\n")
      return [`${side}: ${first} @${m.time}`, ...rest].join("\n")
    })
    .join("\n")
}

/**
 * Turns parsed lines into messages. A line that keeps its position, sender and type
 * keeps the old message's id, photo, reaction, reply and receipt.
 */
export function applyScript(
  items: ParsedLine[],
  previous: Message[],
  ids: { me: string; them: string },
  newId: () => string,
  fallbackTime: string,
): Message[] {
  let lastTime = fallbackTime
  return items.map((item, i) => {
    const senderId = item.kind === "date" ? ids.them : item.side === "me" ? ids.me : ids.them
    const old = previous[i]
    const keep = old && old.kind === item.kind && (item.kind === "date" || old.senderId === senderId)
    const time = item.time ?? (keep ? old.time : lastTime)
    if (item.kind !== "date") lastTime = time
    const base: Message = keep
      ? { ...old }
      : {
          id: newId(),
          senderId,
          kind: item.kind,
          text: "",
          media: "",
          durationSec: 0,
          time,
          receipt: "read",
          reaction: "",
          replyToId: "",
          edited: false,
        }
    return { ...base, senderId, kind: item.kind, text: item.text, time, durationSec: item.kind === "voice" ? item.durationSec : base.durationSec }
  })
}
