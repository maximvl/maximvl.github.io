import { resolve } from 'node:path';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  appType: 'mpa',
  plugins: [tailwindcss(), svelte()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        poe: resolve(import.meta.dirname, 'poe/index.html'),
        poeMods: resolve(import.meta.dirname, 'poe/mods/index.html'),
        eldritch: resolve(import.meta.dirname, 'poe/mods/eldritch/index.html'),
        corrupted: resolve(import.meta.dirname, 'poe/mods/corrupted/index.html'),
        legacyMods: resolve(import.meta.dirname, 'mods/index.html'),
        legacyCorrupted: resolve(import.meta.dirname, 'corrupted/index.html')
      }
    }
  }
});
