import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  server: {
    host: true,
    allowedHosts: ['chahd.lo9mane.cfd', 'chahd.lo9mane.cfd', 'localhost', '127.0.0.1'],
  },
})
