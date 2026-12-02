import { defineConfig } from "vitest/config";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import path from "path";

export default defineConfig({
  test: {
    globals: true,
    name: "storybook",
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [
        {
          browser: "chromium", 
        },
      ],
    },
  },
  plugins: [
    storybookTest({
      configDir: path.join(__dirname, ".storybook"),
    }),
  ],
});