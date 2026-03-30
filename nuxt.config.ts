// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  alias: {
    "@": "/<rootDir>/app",
  },
  css: ['98.css', '../assets/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
});
