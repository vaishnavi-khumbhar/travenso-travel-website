import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH: '/' for a custom domain, '/repo-name/' for a GitHub Pages project link.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    target: 'es2019',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion';
            if (id.includes('react-router') || id.includes('@remix-run')) return 'router';
            if (id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler')) return 'react';
          }
        },
      },
    },
  },
  ssr: { noExternal: ['react-helmet-async'] },
});