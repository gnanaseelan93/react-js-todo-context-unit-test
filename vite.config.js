import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, // use global test APIs (describe/it/expect)
    environment: "jsdom", // simulate browser DOM
    setupFiles: "./src/setupTests.js",
    coverage: {
      provider: "v8", // 'v8' via @vitest/coverage-v8
      reportsDirectory: "./coverage",
      reporter: ["text", "html"],
      all: true,
      include: ["src/**/*.{js,jsx,ts,tsx}"],
    },
  },
});
