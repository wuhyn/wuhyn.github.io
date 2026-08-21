// GitHub Pages serves 404.html for any unknown path. Shipping a copy of
// index.html under that name lets deep links like /projects boot the app
// with the URL intact, instead of showing the default 404 page.
import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const dist = resolve(process.cwd(), 'dist');
const source = resolve(dist, 'index.html');

if (!existsSync(source)) {
  console.error('spa-fallback: dist/index.html not found — run the build first.');
  process.exit(1);
}

copyFileSync(source, resolve(dist, '404.html'));
console.log('spa-fallback: wrote dist/404.html');
