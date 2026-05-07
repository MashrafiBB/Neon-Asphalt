import { defineConfig } from 'vite'

/** Fixes many “can't connect” cases: wrong host, guessing port, opening file:// instead of server. */
export default defineConfig({
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: false,
    open: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: false,
    open: true,
  },
})
