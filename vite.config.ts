import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Se eliminó el bloque optimizeDeps.exclude para que Vite pre-empaquete lucide-react
  // y así evitar que los bloqueadores de anuncios impidan su descarga.
});
