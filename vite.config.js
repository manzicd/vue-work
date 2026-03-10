import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vite config — tells Vite to use the Vue plugin so it understands .vue files
export default defineConfig({
  plugins: [vue()]
})
