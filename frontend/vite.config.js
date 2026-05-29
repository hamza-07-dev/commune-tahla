import { defineConfig } from 'vite';
import react            from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  build: {
    sourcemap: false,
    minify:    'esbuild',
  },
  esbuild: {
    /*
    | drop: ['console', 'debugger']
    | Instructs esbuild to strip all console.* calls and debugger
    | statements from the production bundle automatically.
    | This means you don't have to manually hunt them all down.
    */
    drop: mode === 'production' ? ['console', 'debugger'] : [],
  },
}));