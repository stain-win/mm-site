import { defineConfig } from "@solidjs/start/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  server: {
    prerender: {
      crawlLinks: true,
      // Only the homepage goes live. The earlier versions still open in the dev server.
      routes: ["/"]
    }
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
