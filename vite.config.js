import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: '127.0.0.1',
    port: 3000,
    https: {
      key: fs.readFileSync('./local.fleet.transight.net-key.pem'),
      cert: fs.readFileSync('./local.fleet.transight.net.pem'),
    }
  }
})
