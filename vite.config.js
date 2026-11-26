import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
  build: {
    // Sem sourcemaps em produção (segurança: não expõe código-fonte)
    sourcemap: false,
    // esbuild é o minificador padrão do Vite (já incluso, sem instalação extra)
    minify: 'esbuild',
    // Aumenta o limite de aviso de chunk (resolve o warning anterior)
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Code splitting manual: separa vendors dos chunks da app
        // Por quê: o navegador pode usar cache de bibliotecas entre navegações
        manualChunks: {
          'vendor-react':   ['react', 'react-dom', 'react-router-dom'],
          'vendor-ui':      ['framer-motion', 'lucide-react', '@radix-ui/react-select', '@radix-ui/react-dialog'],
          'vendor-map':     ['leaflet', 'react-leaflet'],
          'vendor-query':   ['@tanstack/react-query'],
        },
      },
    },
  },
});
