import { defineConfig } from "@solidjs/start/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  server: {
    prerender: {
      crawlLinks: true,
      // The earlier homepages still open in the dev server but don't go live.
      // Firebase serves /404.html for any address that doesn't exist.
      routes: [
        "/",
        "/work/codegenerato",
        "/work/tally",
        "/work/gaia",
        "/work/esp32rs",
        "/404.html",
        "/sitemap.xml",
        "/llms.txt"
      ]
    }
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
