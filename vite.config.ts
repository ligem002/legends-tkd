import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH is set by the deploy workflow, so you don't need to edit this.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
})
