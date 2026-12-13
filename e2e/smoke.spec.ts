import { expect, test } from "@playwright/test";

test("첫 화면이 열리고 앱 이름이 보인다", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("club-manager");
});
