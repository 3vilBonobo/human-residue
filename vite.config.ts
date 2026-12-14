import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [vue()],
  build: {
    outDir: mode === "laboratory" ? "dist-lab" : mode === "3d-lab" ? "dist-3d-lab" : "dist",
    rollupOptions: {
      input: mode === "laboratory" ? "lab.html" : mode === "3d-lab" ? "lab-3d.html" : ["index.html", "lab.html", "lab-3d.html"],
    },
  },
}));
