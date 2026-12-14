import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Le site est servi sur https://louis-ala.github.io/Fanbase-react-project/
  base: '/Fanbase-react-project/',
  plugins: [react(), tailwindcss()],
})
