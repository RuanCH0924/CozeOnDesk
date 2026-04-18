import { test, expect } from '@playwright/test'

test('loads chat UI', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('body')).toBeVisible()
})