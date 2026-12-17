import { expect, test } from "@playwright/test"

test("landing: filter the catalog and open a layout in the studio", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toContainText("WhatsApp, Instagram and TikTok")

  const cards = page.locator("#layouts li")
  await expect(cards).toHaveCount(5)
  await page.getByRole("button", { name: "Comments" }).click()
  await expect(page.getByRole("button", { name: "Comments" })).toHaveAttribute("aria-pressed", "true")
  await expect(cards).toHaveCount(2)
  await expect(cards.first()).toContainText("Not built yet")
  await page.getByRole("button", { name: "Direct messages" }).click()
  await expect(cards).toHaveCount(3)

  await page.getByRole("link", { name: "Open Instagram in the studio" }).click()
  await expect(page).toHaveURL(/\/studio$/)
  await expect(page.locator("#export-root")).toHaveAttribute("data-chat-platform", "instagram")
})

test("landing has no em dashes in copy", async ({ page }) => {
  await page.goto("/")
  expect(await page.locator("body").innerText()).not.toContain("—")
})

test("landing is keyboard navigable with a visible focus ring", async ({ page }) => {
  await page.goto("/")
  const seen: string[] = []
  for (let i = 0; i < 13; i++) {
    await page.keyboard.press("Tab")
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement
      const cs = getComputedStyle(el)
      return {
        name: (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 40),
        visible: el.matches(":focus-visible") && (cs.boxShadow !== "none" || cs.outlineStyle !== "none"),
      }
    })
    expect(info.visible, `focus ring on "${info.name}"`).toBe(true)
    seen.push(info.name)
  }
  expect(seen).toContain("Open the studio")
  expect(seen).toContain("Open TikTok in the studio")
  await page.keyboard.press("Enter")
  await expect(page.locator("#export-root")).toHaveAttribute("data-chat-platform", "tiktok")
})
