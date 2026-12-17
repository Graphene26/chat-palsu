import { domToCanvas } from "modern-screenshot"

export type ExportArea = "frame" | "screen"

export interface ExportOptions {
  scale: 1 | 2 | 3
  area: ExportArea
  watermark: boolean
  onProgress?: (ratio: number) => void
}

export const WATERMARK_TEXT = "Made with Fake Chat Studio"


/** Draws the mockup label centered just above the bottom of the message area (above any input bar). */
function drawWatermark(canvas: HTMLCanvasElement, scale: number, anchor: { x: number; w: number; bottom: number }) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const fontSize = 11 * scale
  ctx.font = `600 ${fontSize}px -apple-system, "Segoe UI", Roboto, Arial, sans-serif`
  const padX = 9 * scale
  const textW = ctx.measureText(WATERMARK_TEXT).width
  const w = textW + padX * 2
  const h = 22 * scale
  const x = anchor.x + (anchor.w - w) / 2
  const y = anchor.bottom - h - 10 * scale
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, h / 2)
  ctx.fillStyle = "rgba(0, 0, 0, 0.62)"
  ctx.fill()
  ctx.lineWidth = scale
  ctx.strokeStyle = "rgba(255, 255, 255, 0.28)"
  ctx.stroke()
  ctx.fillStyle = "#ffffff"
  ctx.textBaseline = "middle"
  ctx.fillText(WATERMARK_TEXT, x + padX, y + h / 2 + scale * 0.5)
}

/** Renders the export node (never the stage, overlay or toolbar) to a PNG blob. */
export async function exportPng(root: HTMLElement, opts: ExportOptions): Promise<Blob> {
  const screen = root.querySelector<HTMLElement>(".cv-screen")
  const node = opts.area === "screen" && screen ? screen : root
  const canvas = await domToCanvas(node, {
    // The stage scales the canvas with a CSS transform; capture at natural size, not on-screen size.
    width: node.offsetWidth,
    height: node.offsetHeight,
    scale: opts.scale,
    backgroundColor: null,
    // A screen-only export reads like a real phone screenshot: square corners.
    style: node === screen ? { borderRadius: "0" } : undefined,
    progress: (current, total) => opts.onProgress?.(total ? current / total : 0),
  })
  if (opts.watermark) {
    const base = node.getBoundingClientRect()
    const target = (root.querySelector<HTMLElement>("[data-chat-body]") ?? screen ?? node).getBoundingClientRect()
    // Bounding rects include the stage zoom, so convert back to natural pixels first.
    const zoom = base.width / node.offsetWidth || 1
    const toPx = (v: number) => (v / zoom) * opts.scale
    drawWatermark(canvas, opts.scale, {
      x: toPx(target.left - base.left),
      w: toPx(target.width),
      bottom: toPx(target.bottom - base.top),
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
