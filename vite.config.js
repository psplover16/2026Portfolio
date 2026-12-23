import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' 讓 GitHub Pages 子路徑（/2026Portfolio/）也能正確載入資產
export default defineConfig({
  plugins: [vue()],
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
})
