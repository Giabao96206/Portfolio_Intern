import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env };
  const domain = env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || env.VITE_VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL || env.VITE_VERCEL_URL || 'http://127.0.0.1:5173';
  const siteOrigin = new URL(/^https?:\/\//.test(domain) ? domain : `https://${domain}`).origin;
  return {
  plugins: [react(), tailwindcss(), {
    name: 'social-preview-metadata',
    transformIndexHtml: {
      order: 'pre',
      handler: html => html.replaceAll('%SITE_ORIGIN%', siteOrigin),
    },
  }],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules/three')) {
            return 'three';
          }
          if (id.includes('node_modules/@react-three')) {
            return 'react-three';
          }
          if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) {
            return 'animation';
          }
        },
      },
    },
  },
  };
})


