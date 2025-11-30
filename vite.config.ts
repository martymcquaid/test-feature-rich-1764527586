import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/0b46ae04-2d1c-487f-889f-b9fcfa7328c4/preview/',
  plugins: [react()],
  server: {
    port: 5115,
    host: '0.0.0.0',
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5115,
    }
  }
})
