import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  // در GitHub Pages در مسیر /<repo-name>/ سرو می‌شود؛
  // مقدار BASE_PATH از ورک‌فلوی deploy تنظیم می‌شود و در حالت لوکال "/" است.
  base: process.env.BASE_PATH || "/",
  plugins: [vue(), tailwindcss()],
  server: {
    port: 3000,
    open: true,
  },
});
