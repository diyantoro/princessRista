import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Cap waktu build (WIB) supaya versi yang sedang dibuka bisa dipastikan.
const buildStamp = new Date()
  .toLocaleTimeString("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
  .replace(":", ".");

export default defineConfig({
  // Path relatif agar hasil build aman di Netlify, GitHub Pages, atau subfolder apa pun.
  base: "./",
  plugins: [react()],
  define: {
    __BUILD_STAMP__: JSON.stringify(buildStamp),
  },
  build: {
    // Bundel JS/CSS dipisah dari folder `assets` milik foto dan lagu.
    assetsDir: "static",
  },
});
