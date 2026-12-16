import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';
import {resolveContactEnv} from './src/contact';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '');
  const contactEnv = resolveContactEnv({
    VITE_GITHUB: env.VITE_GITHUB,
    VITE_LINKEDIN: env.VITE_LINKEDIN,
    VITE_EMAIL: env.VITE_EMAIL,
    VITE_LOCATION: env.VITE_LOCATION,
  });

  return {
    define: {
      'import.meta.env.VITE_GITHUB': JSON.stringify(contactEnv.github),
      'import.meta.env.VITE_LINKEDIN': JSON.stringify(contactEnv.linkedIn),
      'import.meta.env.VITE_EMAIL': JSON.stringify(contactEnv.email),
      'import.meta.env.VITE_LOCATION': JSON.stringify(contactEnv.location),
    },
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
