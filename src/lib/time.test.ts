import { describe, expect, it } from "vitest"
import { formatDuration, formatTime, normalizeTime, shiftTime } from "./time"

describe("time helpers", () => {
  it("normalizes and validates", () => {
    expect(normalizeTime("9:5")).toBe("09:05")
    expect(normalizeTime("24:00")).toBeNull()
    expect(normalizeTime("abc")).toBeNull()
  })
  it("formats 12h and 24h", () => {
    expect(formatTime("00:05", "12h")).toBe("12:05 AM")
    expect(formatTime("13:41", "12h")).toBe("1:41 PM")
    expect(formatTime("9:41", "24h")).toBe("09:41")
  })
  it("shifts across midnight", () => {
    expect(shiftTime("23:59", 2)).toBe("00:01")
    expect(shiftTime("00:00", -1)).toBe("23:59")
  })
  it("formats durations", () => {
    expect(formatDuration(67)).toBe("1:07")
  })
})
