/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import type { Plugin } from 'vite';

/**
 * Magenta (version « esm », utilisée dans le worker de transcription) importe trois modules CommonJS
 * avec « import * as X » puis appelle X comme une fonction : on remplace par un import par défaut.
 */
const magentaCjs = (): Plugin => ({
  name: 'magenta-cjs',
  transform(code, id) {
    if (!/@magenta[\\/]music[\\/]esm[\\/]core[\\/]audio_utils\.js$/.test(id)) return null;
    return code.replace(/import \* as (FFT|ndarray|resample) from/g, 'import $1 from');
  },
});

export default defineConfig({
  base: '/solfege/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'fonts/Bravura.woff2'],
      manifest: {
        name: 'Solfège',
        short_name: 'Solfège',
        description: 'Lecture de notes au piano et théorie du solfège, en français.',
        lang: 'fr',
        start_url: '/solfege/',
        scope: '/solfege/',
        display: 'standalone',
        background_color: '#f6f3ee',
        theme_color: '#b5562a',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,woff2,mp3}'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
      },
    }),
  ],
  worker: { format: 'es', plugins: () => [magentaCjs()] },
  test: {
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts',
    globals: true,
  },
});
