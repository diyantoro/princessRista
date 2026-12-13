import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Path relatif agar hasil build aman di Netlify, GitHub Pages, atau subfolder apa pun.
  base: "./",
  plugins: [react()],
  build: {
    // Bundel JS/CSS dipisah dari folder `assets` milik foto dan lagu.
    assetsDir: "static",
  },
});
