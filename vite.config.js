import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// SPA fallback is on by default in `vite dev` and `vite preview`,
// so /works, /about and /case-studies/... all load the app.
export default defineConfig({
  plugins: [react()],
})
