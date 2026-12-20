import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Served from GitHub Pages at /CeraFlaw-Website/
export default defineConfig({
  base: '/CeraFlaw-Website/',
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1300, // three.js loads lazily with the 3D scenes
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) return 'motion'
        },
      },
    },
  },
})
