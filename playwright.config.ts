import { defineConfig, devices } from "@playwright/test";

// 화면 자동 테스트(E2E). npm run check 에 포함되어 머지 관문 역할을 합니다.
// 빌드된 화면(dist)을 vite preview 로 띄운 뒤, 데스크톱과 휴대폰 크기 두 가지로 검사합니다.
export default defineConfig({
  testDir: "e2e",
  outputDir: "test-results",
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report" }]],
  use: {
    baseURL: "http://localhost:4173",
    screenshot: "on",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npx vite preview",
    url: "http://localhost:4173",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
