import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  
  const keyPath = './local.fleet.transight.net-key.pem';
  const certPath = './local.fleet.transight.net.pem';
  const hasCert = fs.existsSync(keyPath) && fs.existsSync(certPath);

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
    server: {
      host: '127.0.0.1',
      port: 3000,
      ...(hasCert ? {
        https: {
          key: fs.readFileSync(keyPath),
          cert: fs.readFileSync(certPath),
        }
      } : {}),
      proxy: {
        '/api': {
          target: env.VITE_API_TARGET || 'http://localhost:8000',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, ''),
          cookieDomainRewrite: env.VITE_COOKIE_DOMAIN || 'localhost'
        }
      }
    }
  }
})
