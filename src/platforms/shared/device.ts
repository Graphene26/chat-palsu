import type { DeviceKind } from "@/types/project"

/** Natural pixel sizes from canvas.css (screen + bezel padding). Keep in sync with that file. */
const SCREEN: Record<DeviceKind, { w: number; h: number }> = {
  iphone: { w: 390, h: 844 },
  android: { w: 393, h: 852 },
  none: { w: 390, h: 844 },
}
const BEZEL: Record<DeviceKind, number> = { iphone: 12, android: 10, none: 0 }

export function deviceSize(device: DeviceKind, area: "frame" | "screen"): { w: number; h: number } {
  const s = SCREEN[device]
  const b = area === "frame" ? BEZEL[device] : 0
  return { w: s.w + b * 2, h: s.h + b * 2 }
}
