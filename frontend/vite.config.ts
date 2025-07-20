import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Dev Container用の外部アクセス許可
    port: 5173,
    strictPort: true, // ポート競合時にエラーで停止
  },
})
