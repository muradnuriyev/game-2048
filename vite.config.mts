import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// ⚠️ В prod base должен быть './', чтобы file:// нашёл /assets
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
