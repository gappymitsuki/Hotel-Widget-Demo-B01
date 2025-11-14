import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'GappyHotelWidgetBundle',
      fileName: () => 'gappy-hotel-widget.js',
      formats: ['iife']
    },
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // Ensure CSS is inlined into the JS bundle
        inlineDynamicImports: true
      }
    }
  },
  // For dev server, serve from demo directory
  root: 'demo',
  publicDir: false,
  server: {
    open: '/index.html'
  }
});
