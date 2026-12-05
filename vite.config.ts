import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

/** The bundle carries no licence comments, so three.js's MIT notice (which must travel with it) goes into licenses.txt. */
function licenses(): Plugin {
  return {
    name: 'shift-licenses',
    apply: 'build',
    generateBundle() {
      const three = readFileSync(resolve(import.meta.dirname, 'node_modules/three/LICENSE'), 'utf8');
      this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: `three.js (https://threejs.org)\n\n${three.trim()}\n` });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [licenses()],
  build: { sourcemap: false, chunkSizeWarningLimit: 1500, emptyOutDir: true },
});
