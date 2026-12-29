import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Relative paths, and no file names starting with an underscore (GitHub Pages skips those)
export default defineConfig({ base: './', plugins: [react()], build: { outDir: '../studio', emptyOutDir: true, target: 'es2022', chunkSizeWarningLimit: 9000, rollupOptions: { output: { entryFileNames: 'app/s-[hash].js', chunkFileNames: 'app/s-[hash].js', assetFileNames: 'app/s-[hash][extname]' } } } });
