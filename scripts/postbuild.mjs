import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const routes = ['atelier', 'nocturne', 'solis', 'archive', 'villa', 'khora', 'studio'];

for (const route of routes) {
  const dir = path.join(distDir, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), indexHtml, 'utf-8');
}

// GitHub Pages SPA fallback
fs.writeFileSync(path.join(distDir, '404.html'), indexHtml, 'utf-8');
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf-8');

console.log('Postbuild complete: generated route entrypoints for', routes.join(', '));
