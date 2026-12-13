import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// 화면(웹) 코드는 web/, 도메인 로직은 src/ 에 둡니다. 화면은 src/ 를 import 해서 씁니다.
export default defineConfig({
  root: "web",
  plugins: [react()],
  build: { outDir: "../dist", emptyOutDir: true },
  server: { port: 5173 },
  preview: { port: 4173, strictPort: true },
});
