import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// The laboratory is an explicit development build, never part of `npm run build`.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [vue()],
  build: {
    outDir: mode === 'laboratory' ? 'dist-lab' : 'dist',
    rollupOptions: { input: mode === 'laboratory' ? 'lab.html' : 'index.html' },
  },
}))
