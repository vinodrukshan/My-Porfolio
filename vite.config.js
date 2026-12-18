import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

/**
 * Copies the root `assets/` folder (images, fonts, 3D models) into `dist/assets/`
 * on production builds so `./assets/...` paths work identically in dev and prod.
 */
function copyAssetsPlugin() {
  return {
    name: 'copy-portfolio-assets',
    closeBundle() {
      const srcDir = path.resolve(__dirname, 'assets');
      const destDir = path.resolve(__dirname, 'dist/assets');
      if (fs.existsSync(srcDir)) {
        fs.cpSync(srcDir, destDir, { recursive: true });
      }
    },
  };
}

export default defineConfig({
  base: './',
  publicDir: false,
  css: {
    postcss: {
      plugins: [],
    },
  },
  plugins: [copyAssetsPlugin()],
  assetsInclude: ['**/*.glb', '**/*.gltf'],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      input: {
        index: path.resolve(__dirname, 'index.html'),
        about: path.resolve(__dirname, 'about.html'),
        projects: path.resolve(__dirname, 'projects.html'),
        'project-details': path.resolve(__dirname, 'project-details.html'),
        experience: path.resolve(__dirname, 'experience.html'),
        skills: path.resolve(__dirname, 'skills.html'),
        services: path.resolve(__dirname, 'services.html'),
        contact: path.resolve(__dirname, 'contact.html'),
        admin: path.resolve(__dirname, 'admin.html'),
      },
      output: {
        manualChunks: {
          three: ['three'],
          gsap: ['gsap'],
        },
      },
    },
  },
});
