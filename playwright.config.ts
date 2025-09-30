/**
 * Playwright configuration file.
 * Syfte: Här kan du konfigurera testmiljö, browsers, reporter, timeout mm.
 *
 * Läs mer om konfiguration:
 * https://playwright.dev/docs/test-configuration
 */
import { defineConfig } from "@playwright/test";

export default defineConfig({
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
  },
});
