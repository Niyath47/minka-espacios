import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative base: assets resolve correctly both at a domain root
  // (minkaespacios.com) and under a subpath (e.g. *.github.io/minka-espacios/).
  base: './',
})
