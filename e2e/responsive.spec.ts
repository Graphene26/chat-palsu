import { expect, test } from "@playwright/test"
import { openStudio } from "./helpers"

test.describe("phone width", () => {
  test.use({ viewport: { width: 375, height: 812 } })

  test("studio fits, toolbar stays on screen, panels open as sheets", async ({ page }) => {
    await openStudio(page)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
    const tb = await page.getByRole("toolbar", { name: "Canvas tools" }).boundingBox()
    expect(tb!.x).toBeGreaterThanOrEqual(0)
    expect(tb!.x + tb!.width).toBeLessThanOrEqual(375)

    await page.getByRole("button", { name: "Chat settings" }).click()
    await expect(page.getByRole("dialog")).toContainText("Platform")
    await page.keyboard.press("Escape")
    await expect(page.getByRole("dialog")).toHaveCount(0)

    await page.getByRole("button", { name: "Conversation panel" }).click()
    await expect(page.getByRole("dialog")).toContainText("People")
    await page.keyboard.press("Escape")

    await page.getByRole("button", { name: "More" }).click()
    await page.getByRole("menuitem", { name: "Dark theme" }).click()
    await expect(page.locator("html")).toHaveAttribute("data-app-theme", "dark")
  })
})

test("blank chat shows the empty state and can be undone", async ({ page }) => {
  await openStudio(page)
  await page.getByRole("button", { name: "More" }).click()
  await page.getByRole("menuitem", { name: "New blank chat" }).click()
  await expect(page.locator("#export-root [data-msg-id]")).toHaveCount(0)
  await expect(page.getByRole("button", { name: "Add first message" })).toBeVisible()
  await page.getByRole("button", { name: "Undo" }).last().click()
  await expect(page.locator("#export-root [data-msg-id]").first()).toBeVisible()
})
