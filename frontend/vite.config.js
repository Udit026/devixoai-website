// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })



import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Local dev mein /api ki requests local backend (npm run server, port 5000) par jati hain.
    // Vercel par iski zarurat nahi — wahan /api ko Vercel functions sambhalte hain.
    proxy: { '/api': 'http://localhost:5000' },
  },
})
