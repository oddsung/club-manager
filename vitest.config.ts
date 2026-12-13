import { configDefaults, defineConfig } from "vitest/config";

// e2e/ 는 Playwright가 실행합니다. .worktrees/ 는 에이전트 팀원의 작업 폴더 — 루트 검사에서 제외 (각 worktree에서 따로 검사)
export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, ".worktrees/**", "e2e/**"],
  },
});
