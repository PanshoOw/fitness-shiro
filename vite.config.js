import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],

  base: command === 'build' || isPreview === true
    ? '/fitness-shiro/'
    : '/',

  server: {
    port: 5173,
    strictPort: true
  }
}))