import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base: works at https://jhemz.github.io/SamFarmer/ and on a custom domain
  base: './',
})
