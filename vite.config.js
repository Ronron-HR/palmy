import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // React ændrer sig sjældent. I en egen fil (med hashet navn og evig
        // cache, se public/_headers) skal tilbagevendende besøgende kun hente
        // den ændrede appkode efter en deploy, ikke React igen.
        manualChunks(id) {
          if (/node_modules[/\\](react|react-dom|scheduler)[/\\]/.test(id)) return 'react'
        },
      },
    },
  },
})
