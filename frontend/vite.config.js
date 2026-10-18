import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Dockerfile frontend ожидает результат сборки в папке build (как у create-react-app)
    outDir: 'build',
  },
})
