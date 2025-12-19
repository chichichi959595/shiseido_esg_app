import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // 設定為 true 代表允許任何外部網址連線 (包含 ngrok)
    allowedHosts: true,
  }
})