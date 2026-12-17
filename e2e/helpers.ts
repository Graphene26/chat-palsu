import { expect, type Page } from "@playwright/test"
import { readFile } from "node:fs/promises"

export async function openStudio(page: Page) {
  await page.goto("/studio")
  // The save indicator is visually hidden below 1280px, so wait for its text, not its visibility.
  await expect(page.getByRole("status").filter({ hasText: "Saved in this browser" })).toHaveCount(1)
  await expect(page.locator("#export-root [data-msg-id]").first()).toBeVisible()
}

export async function chooseSegment(page: Page, group: string, option: string) {
  await page.getByRole("radiogroup", { name: group }).getByRole("radio", { name: option }).click()
}

export async function switchPlatform(page: Page, name: string) {
  await page.getByRole("combobox", { name: "Platform" }).click()
  await page.getByRole("option", { name }).click()
  await expect(page.locator("#export-root")).toHaveAttribute("data-chat-platform", name.toLowerCase())
}

/** Exports a PNG through the dialog and returns its pixels, decoded in the page. */
export async function exportAndDecode(
  page: Page,
  opts: { name: string; watermark: boolean; scale?: "1x" | "2x" | "3x"; area?: "With frame" | "Screen only" },
) {
  await page.getByRole("button", { name: /^Export/ }).first().click()
  const dialog = page.getByRole("dialog", { name: "Export" })
  await expect(dialog).toBeVisible()
  await chooseSegment(page, "Scale", opts.scale ?? "2x")
  await chooseSegment(page, "Area", opts.area ?? "With frame")
  const sw = dialog.getByRole("switch", { name: "Watermark" })
  if ((await sw.getAttribute("aria-checked")) !== String(opts.watermark)) await sw.click()

  const [download] = await Promise.all([page.waitForEvent("download"), dialog.getByRole("button", { name: /Export PNG/ }).click()])
  await expect(dialog.getByText("Download again")).toBeVisible()
  const filename = download.suggestedFilename()
  const b64 = (await readFile((await download.path())!)).toString("base64")
  await page.keyboard.press("Escape")

  const info = await page.evaluate(
    async ({ data, name }) => {
      const img = new Image()
      img.src = `data:image/png;base64,${data}`
      await img.decode()
      const c = document.createElement("canvas")
      c.width = img.width
      c.height = img.height
      const ctx = c.getContext("2d")!
      ctx.drawImage(img, 0, 0)
      const store = ((window as unknown as { __exports?: Record<string, ImageData> }).__exports ??= {})
      store[name] = ctx.getImageData(0, 0, c.width, c.height)
      const px = (x: number, y: number) => Array.from(ctx.getImageData(x, y, 1, 1).data)
      return { width: c.width, height: c.height, corner: px(0, 0) }
    },
    { data: b64, name: opts.name },
  )
  return { filename, ...info }
}

/** Counts differing pixels between two stored exports, inside and outside a horizontal band. */
export function diffExports(page: Page, a: string, b: string, band: { top: number; bottom: number }) {
  return page.evaluate(
    ({ a, b, band }) => {
      const s = (window as unknown as { __exports: Record<string, ImageData> }).__exports
      const A = s[a]
      const B = s[b]
      let inside = 0
      let outside = 0
      for (let i = 0; i < A.data.length; i += 4) {
        if (A.data[i] === B.data[i] && A.data[i + 1] === B.data[i + 1] && A.data[i + 2] === B.data[i + 2] && A.data[i + 3] === B.data[i + 3]) continue
        const y = Math.floor(i / 4 / A.width)
        if (y >= band.top && y <= band.bottom) inside++
        else outside++
      }
      return { inside, outside }
    },
    { a, b, band },
  )
}
