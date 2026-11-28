import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the same build works on the GitHub Pages project URL
// (https://lumivex-aaruchudar.github.io/lumivex-website/) and on a custom domain.
export default defineConfig({
  base: './',
  plugins: [react()],
})
