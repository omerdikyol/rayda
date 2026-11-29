import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig(() => ({
  plugins: [react()],
  // Served from the root of rayda.dikyol.dev (GitHub Pages custom domain).
  base: '/',
}));
