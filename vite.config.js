import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// SPA fallback is on by default in `vite dev` and `vite preview`,
// so /works, /about and /case-studies/... all load the app.
// The diary prototype is a separate static app in public/diary; the dev server
// needs telling to open it at /diary/ instead of falling back to the portfolio.
const diary = {
  name: 'diary-index',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      req.url = req.url.replace(/^\/diary\/?(?=\?|$)/, '/diary/index.html')
      next()
    })
  },
}

export default defineConfig({
  plugins: [react(), diary],
})
