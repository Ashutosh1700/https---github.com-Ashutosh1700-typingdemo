import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),

  tailwindcss(),

  ],
  server: {
    allowedHosts: ['8270-115-97-143-103.ngrok-free.app'],
  },
})
