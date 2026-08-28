import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
// Deployed to GitHub Pages at https://hoangcodes.github.io/netsuite-portfolio/,
// so production assets are served from the /netsuite-portfolio/ subpath. Dev
// stays at root. If you later use a custom domain, set base back to '/'.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/netsuite-portfolio/' : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
