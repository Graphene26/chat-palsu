import { expect, test } from "@playwright/test"
import { diffExports, exportAndDecode, openStudio, switchPlatform } from "./helpers"

test("write a chat, switch platforms, undo and redo", async ({ page }) => {
  await openStudio(page)
  const bubbles = page.locator("#export-root [data-msg-id]")
  const before = await bubbles.count()

  const composer = page.getByLabel("New message")
  await composer.fill("Running 5 min late")
  await composer.press("Enter")
  await composer.fill("No rush")
  await composer.press("Control+Enter")
  await expect(bubbles).toHaveCount(before + 2)
  await expect(page.locator("#export-root")).toContainText("No rush")

  for (const name of ["Instagram", "TikTok", "WhatsApp"]) {
    await switchPlatform(page, name)
    await expect(bubbles).toHaveCount(before + 2)
    await expect(page.locator("#export-root")).toContainText("Running 5 min late")
  }

  await page.locator("#export-root").click({ position: { x: 5, y: 5 } })
  await page.keyboard.press("Control+z")
  await expect(page.locator("#export-root")).toHaveAttribute("data-chat-platform", "tiktok")
  await page.keyboard.press("Control+Shift+z")
  await expect(page.locator("#export-root")).toHaveAttribute("data-chat-platform", "whatsapp")
})

test("project survives a reload", async ({ page }) => {
  await openStudio(page)
  await page.locator("#project-title").fill("Court booking")
  const composer = page.getByLabel("New message")
  await composer.fill("Persist me")
  await composer.press("Enter")
  await switchPlatform(page, "Instagram")
  await expect(page.getByText("Saved in this browser")).toBeVisible()
  await page.waitForTimeout(600) // autosave debounce is 400ms

  await page.reload()
  await expect(page.getByText("Saved in this browser")).toBeVisible()
  await expect(page.locator("#project-title")).toHaveValue("Court booking")
  await expect(page.locator("#export-root")).toHaveAttribute("data-chat-platform", "instagram")
  await expect(page.locator("#export-root")).toContainText("Persist me")
})

test("selection overlay never sits inside the export node", async ({ page }) => {
  await openStudio(page)
  await page.locator("#export-root [data-msg-id]").nth(2).click()
  await expect(page.locator(".stage-overlay [data-selection-outline], .stage-overlay > *").first()).toBeVisible()
  expect(await page.locator("#export-root .stage-overlay").count()).toBe(0)
  expect(await page.locator("#export-root [data-selection-outline]").count()).toBe(0)
})

test("PNG export: size, transparent corners, watermark on and off", async ({ page }) => {
  test.setTimeout(90_000)
  await openStudio(page)
  await page.locator("#export-root [data-msg-id]").nth(2).click() // a selection must not leak into the file

  const on = await exportAndDecode(page, { name: "on", watermark: true })
  expect(on.filename).toBe("sample-chat-whatsapp-2x.png")
  expect([on.width, on.height]).toEqual([828, 1736])
  expect(on.corner[3]).toBe(0) // outside the rounded frame: no stage dots, nothing painted

  const off = await exportAndDecode(page, { name: "off", watermark: false })
  expect([off.width, off.height]).toEqual([828, 1736])

  // Only the watermark band (bottom center of the screen) may differ between the two files.
  // The watermark sits 10px above the bottom of the message area (natural px, here at 2x).
  const bodyBottom = await page.evaluate(() => {
    const root = document.querySelector<HTMLElement>("#export-root")!
    const r = root.getBoundingClientRect()
    const b = root.querySelector("[data-chat-body]")!.getBoundingClientRect()
    return ((b.bottom - r.top) / (r.width / root.offsetWidth)) * 2
  })
  const band = { top: Math.floor(bodyBottom - 64 - 4), bottom: Math.ceil(bodyBottom - 20 + 4) }
  const { inside, outside } = await diffExports(page, "on", "off", band)
  expect(inside).toBeGreaterThan(500)
  expect(outside).toBe(0)

  const screen = await exportAndDecode(page, { name: "screen", watermark: false, scale: "1x", area: "Screen only" })
  expect([screen.width, screen.height]).toEqual([390, 844])
  expect(screen.corner[3]).toBe(255)
})

test("chat canvas ignores the studio theme", async ({ page }) => {
  await openStudio(page)
  const probe = () =>
    page.evaluate(() => {
      const root = document.querySelector("#export-root")!
      const bubble = root.querySelector("[data-msg-id] .wa-bubble, [data-msg-id] span")!
      const r = getComputedStyle(root)
      const b = getComputedStyle(bubble)
      return [r.fontFamily, r.color, b.backgroundColor, b.color, b.fontSize]
    })
  const light = await probe()
  await page.getByRole("button", { name: /Switch studio to dark/ }).click()
  await expect(page.locator("html")).toHaveAttribute("data-app-theme", "dark")
  expect(await probe()).toEqual(light)
})
