import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  base: './',
  publicDir: false,
  build: {
    outDir: 'dist-build',
    emptyOutDir: true,
    assetsDir: 'assets/app',
    rollupOptions: {
      input: path.resolve(process.cwd(), 'src/entry.html')
    }
  }
});
