import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
    server: {
    proxy: {
      '/api': 'http://127.0.0.1:8000',
      '/post': 'http://127.0.0.1:8000',
      '/profile': 'http://127.0.0.1:8000',
      // Добавь остальные пути по необходимости
    },
  },
})
