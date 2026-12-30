import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  server: {
    port: 5173,
    open: false
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        gb300: resolve(__dirname, 'gb300.html'),
        dgxb200: resolve(__dirname, 'dgx-b200.html'),
        cm384: resolve(__dirname, 'cloudmatrix-384.html'),
        ascend950dt: resolve(__dirname, 'ascend-950dt.html')
      }
    }
  }
});
