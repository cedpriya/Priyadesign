import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// SPA fallback is on by default in `vite dev` and `vite preview`,
// so /works, /about and /case-studies/... all load the app.
// The diary, VIBE, Trackmax and Workflow Builder prototypes are separate static apps in public/; the dev server
// needs telling to open them at /diary/, /vibe/, /trackmax/ and /workflow/ instead of falling back to the portfolio.
const prototypes = {
  name: 'prototype-index',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      req.url = req.url.replace(/^\/(diary|vibe|trackmax|workflow)\/?(?=\?|$)/, '/$1/index.html')
      next()
    })
  },
}

export default defineConfig({
  plugins: [react(), prototypes],
})
