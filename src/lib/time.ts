import type { TimeFormat } from "@/types/project"

const HHMM = /^([01]?\d|2[0-3]):([0-5]\d)$/

export function isValidTime(value: string): boolean {
  return HHMM.test(value.trim())
}

/** Normalises "9:5" style input to "09:05"; returns null when it cannot. */
export function normalizeTime(value: string): string | null {
  const m = value.trim().match(/^(\d{1,2}):(\d{1,2})$/)
  if (!m) return null
  const h = Number(m[1])
  const min = Number(m[2])
  if (h > 23 || min > 59) return null
  return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`
}

export function formatTime(value: string, format: TimeFormat): string {
  const norm = normalizeTime(value)
  if (!norm) return value
  if (format === "24h") return norm
  const [h, m] = norm.split(":").map(Number)
  const suffix = h < 12 ? "AM" : "PM"
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`
}

/** Adds minutes to a "HH:mm" time, wrapping around midnight. */
export function shiftTime(value: string, minutes: number): string {
  const norm = normalizeTime(value) ?? "09:41"
  const [h, m] = norm.split(":").map(Number)
  const total = (((h * 60 + m + minutes) % 1440) + 1440) % 1440
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`
}

/** Current wall-clock time. Call from event handlers only (never during render). */
export function nowTime(): string {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
}

export function formatDuration(sec: number): string {
  const s = Math.max(0, Math.round(sec))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}
