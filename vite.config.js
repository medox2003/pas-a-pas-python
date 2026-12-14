import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { defineConfig } from 'vite';

const proxy = { '/api': 'http://127.0.0.1:8008' };

export default defineConfig({
  server: { proxy },
  preview: { proxy },
  build: { target: ['safari16', 'chrome109'] },
  plugins: [{
    name: 'offline-cache',
    async closeBundle() {
      const directory = new URL('./dist/', import.meta.url);
      const assets = await readdir(new URL('assets/', directory));
      const precache = [
        '/index.html', '/manifest.webmanifest', '/scene.webp',
        '/icons/app-192.png', '/icons/app-512.png',
        ...assets.map(name => `/assets/${name}`),
      ];
      const hash = createHash('sha256');
      for (const file of precache) hash.update(await readFile(new URL(file.slice(1), directory)));
      const worker = await readFile(new URL('./src/service-worker.js', import.meta.url), 'utf8');
      hash.update(worker);
      const version = hash.digest('hex').slice(0, 16);
      await writeFile(new URL('sw.js', directory), `const CACHE = 'pas-a-pas-${version}';\nconst PRECACHE = ${JSON.stringify(precache)};\n${worker}`);
    },
  }],
});
