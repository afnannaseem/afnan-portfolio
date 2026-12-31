import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // three.js is large by nature; the 3D scene is already split into its own lazy chunk.
    chunkSizeWarningLimit: 1000,
  },
})
