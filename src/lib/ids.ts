import { nanoid } from "nanoid"

/** Random id. Call from event handlers or store actions only (never during render). */
export function newId(): string {
  return nanoid(10)
}

/** Stable 32-bit hash, used for deterministic visuals (waveforms, avatar colors). */
export function hashString(value: string): number {
  let h = 2166136261
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
