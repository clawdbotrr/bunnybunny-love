import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@mediapipe/tasks-vision')) {
            return 'mediapipe';
          }

          if (id.includes('@react-three/fiber')) {
            return 'r3f';
          }

          if (id.includes('three')) {
            return 'three';
          }

          if (id.includes('tone')) {
            return 'tone';
          }
        },
      },
    },
  },
});
