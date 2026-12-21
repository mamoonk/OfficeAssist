import { defineConfig } from 'vite'

// Vite 8+ handles JSX transform automatically via Rolldown/OXC in this setup.
export default defineConfig({
  esbuild: {
    jsx: 'automatic',
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
})
