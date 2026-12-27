import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Content is deployment-versioned: static output needs no server adapter or runtime binding.
export default defineConfig({
  output: 'static',
  site: 'https://antoniocamacho.dev',
  // One file per page, so static hosts serve /proyectos/mapas without a redirect.
  build: { format: 'file' },
  trailingSlash: 'never',
  vite: { preview: { strictPort: true }, plugins: [tailwindcss()] },
});
