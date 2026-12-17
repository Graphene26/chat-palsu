import { domToCanvas } from "modern-screenshot"

export type ExportArea = "frame" | "screen"

export interface ExportOptions {
  scale: 1 | 2 | 3
  area: ExportArea
  watermark: boolean
  onProgress?: (ratio: number) => void
}

export const WATERMARK_TEXT = "Made with Fake Chat Studio"


function drawWatermark(canvas: HTMLCanvasElement, scale: number, screenBox: { x: number; y: number; w: number; h: number }) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const fontSize = 11 * scale
  ctx.font = `600 ${fontSize}px -apple-system, "Segoe UI", Roboto, Arial, sans-serif`
  const padX = 8 * scale
  const textW = ctx.measureText(WATERMARK_TEXT).width
  const w = textW + padX * 2
  const h = 20 * scale
  const x = screenBox.x + (screenBox.w - w) / 2
  const y = screenBox.y + screenBox.h - h - 44 * scale
  ctx.fillStyle = "rgba(0, 0, 0, 0.5)"
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, h / 2)
  ctx.fill()
  ctx.fillStyle = "#ffffff"
  ctx.textBaseline = "middle"
  ctx.fillText(WATERMARK_TEXT, x + padX, y + h / 2 + scale * 0.5)
}

/** Renders the export node (never the stage, overlay or toolbar) to a PNG blob. */
export async function exportPng(root: HTMLElement, opts: ExportOptions): Promise<Blob> {
  const screen = root.querySelector<HTMLElement>(".cv-screen")
  const node = opts.area === "screen" && screen ? screen : root
  const canvas = await domToCanvas(node, {
    scale: opts.scale,
    backgroundColor: null,
    progress: (current, total) => opts.onProgress?.(total ? current / total : 0),
  })
  if (opts.watermark) {
    const base = node.getBoundingClientRect()
    const s = screen?.getBoundingClientRect() ?? base
    // Bounding rects include the stage zoom, so convert back to natural pixels first.
    const zoom = base.width / node.offsetWidth || 1
    drawWatermark(canvas, opts.scale, {
      x: ((s.left - base.left) / zoom) * opts.scale,
      y: ((s.top - base.top) / zoom) * opts.scale,
      w: (s.width / zoom) * opts.scale,
      h: (s.height / zoom) * opts.scale,
    })
  }
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("PNG encoding failed."))), "image/png"))
}

export function exportFilename(title: string, platform: string, scale: number): string {
  const slug =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "chat"
  return `${slug}-${platform}-${scale}x.png`
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
