import { defineConfig } from 'vite'

// A classic bundle also lets classrooms open the built page from disk.
export default defineConfig({
  base: './',
  build: {
    modulePreload: false,
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
  },
  plugins: [{
    name: 'offline-presentation',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replace('<script type="module" crossorigin', '<script defer')
      },
    },
  }],
})
