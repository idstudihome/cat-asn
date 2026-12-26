import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (
    env.VITE_SITE_URL ||
    process.env.VITE_SITE_URL ||
    'https://cat.studihome.id'
  ).replace(/\/+$/, '');

  return {
    base: '/',
    plugins: [
      react(),
      {
        name: 'seo-canonical-site-url',
        transformIndexHtml: {
          order: 'pre',
          handler(html) {
            return html.replace(/%VITE_SITE_URL%/g, siteUrl);
          }
        }
      }
    ],
    resolve: {
      dedupe: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime']
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'lucide-react',
        '@supabase/supabase-js',
        'jspdf',
        'papaparse',
        'gsap',
        'gsap/ScrollTrigger',
        'lenis',
        'rough-notation',
        'lottie-web/build/player/lottie_light',
        'three',
        'vanta/dist/vanta.fog.min'
      ]
    },
    build: {
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('three') || id.includes('vanta')) {
                return 'vendor-vanta-three';
              }
              if (
                id.includes('gsap') ||
                id.includes('lenis') ||
                id.includes('rough-notation')
              ) {
                return 'vendor-motion';
              }
              if (id.includes('lottie-web')) {
                return 'vendor-lottie';
              }
              if (id.includes('@supabase')) return 'vendor-supabase';
              if (id.includes('lucide-react')) return 'vendor-icons';
              if (id.includes('papaparse')) return 'vendor-csv';
              return 'vendor-react';
            }
            if (id.includes('/src/data/bank2027')) {
              return 'data-bank2027';
            }
            return undefined;
          }
        }
      }
    },
    server: {
      host: '0.0.0.0',
      hmr: false,
      ws: false
    }
  };
});
