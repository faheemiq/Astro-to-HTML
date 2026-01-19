import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import relativeLinks from 'astro-relative-links';
// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Set to false to disable CSS minification by Vite/Rollup
      cssMinify: false,
      // You can also set the main minify option to false to disable JS minification
      minify: false,
    },
  },

  build: {
    // Makes single html files instead of a folder structure
    format: 'file',
  },

  integrations: [icon(), relativeLinks()],
  compressHTML: false, // Disables HTML minification
});
