import { readFile, writeFile } from 'node:fs/promises';

const value = process.env.PYTHON_API_URL?.trim();
if (!value) {
  throw new Error('Ajoutez PYTHON_API_URL dans les variables du projet Netlify.');
}

const upstream = new URL(value);
if (upstream.protocol !== 'https:' || upstream.pathname !== '/' ||
    upstream.search || upstream.hash || upstream.username || upstream.password) {
  throw new Error('PYTHON_API_URL doit être une adresse HTTPS de base, sans chemin ni identifiants.');
}

const redirects = new URL('../dist/_redirects', import.meta.url);
const previous = await readFile(redirects, 'utf8').catch((error) => {
  if (error.code === 'ENOENT') return '';
  throw error;
});
const otherRules = previous.split(/\r?\n/).filter((line) => !/^\s*\/api\/\*\s/.test(line));
const apiRule = `/api/* ${upstream.origin}/api/:splat 200!`;
const lines = [apiRule, ...otherRules].join('\n').trimEnd();
await writeFile(redirects, `${lines}\n`);
console.log('Redirection des requêtes /api/ vers le serveur Python configurée.');
