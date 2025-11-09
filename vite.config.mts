import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Use './' base for production so Electron/file:// resolves assets correctly
export default defineConfig(({ mode }) => ({
  base: mode === 'development' ? '/' : './',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@hooks': path.resolve(__dirname, 'src/hooks'),
      '@logic': path.resolve(__dirname, 'src/logic'),
    },
  },
}))
