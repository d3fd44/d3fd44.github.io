import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Tailwind v4 Vite plugin: compiles Tailwind classes without a separate PostCSS config.
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Maps "@/..." imports to the "src/" folder so Animata components import cleanly.
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
