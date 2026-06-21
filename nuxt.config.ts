import tailwindcss from "@tailwindcss/vite";
import { join } from "path";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  alias: {
    "@": "/<rootDir>/app",
  },
  css: ["98.css", "./assets/main.css"],
  vite: {
    plugins: [tailwindcss()],
    server: {
      fs: {
        allow: [join(__dirname, "node_modules")],
      },
    },
  },
});
