import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages repository URL: https://ankush-nandal.github.io/Portfolio/
export default defineConfig({
  plugins: [react()],
  base: '/Portfolio/'
})