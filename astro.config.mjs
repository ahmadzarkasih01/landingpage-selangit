import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Ganti `site` dengan alamat situs yang sebenarnya setelah domain siap.
export default defineConfig({
  site: 'https://selangit.example.id',
  vite: {
    plugins: [tailwindcss()],
  },
});
