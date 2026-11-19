import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-core':      ['three'],
          'three-framework': ['@react-three/fiber', '@react-three/drei'],
          'gsap':            ['gsap'],
          'icons':           ['lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 850,
  },
});
