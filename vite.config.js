import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages repository URL: https://ankush-nandal.github.io/Portfolio/
export default defineConfig({
  plugins: [react()],
  base: '/Portfolio/'
})