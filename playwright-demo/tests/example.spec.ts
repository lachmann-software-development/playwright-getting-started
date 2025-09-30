/**
 * Exempel på en test fil.
 * Syfte: Visa ett enkelt "hello world"-test som navigerar till Playwrights hemsida
 * och verifierar att en rubrik visas efter ett klick.
 *
 * Läs mer om hur man skriver tester:
 * https://playwright.dev/docs/writing-tests
 */

import { expect, test } from "@playwright/test";

test("hello world test", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  await page.getByRole("link", { name: "Get started" }).click();
  await expect(page.locator("h1")).toContainText("Installation");
});
