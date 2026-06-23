import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps asset paths relative so the build works on GitHub Pages.
// For a project page (user.github.io/repo) you can also set base: '/repo/'.
export default defineConfig({
  plugins: [react()],
  base: './',
});
