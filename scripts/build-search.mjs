import { execFileSync } from 'node:child_process';
import path from 'node:path';

const dist = path.resolve('src/.vitepress/dist');
const bin = path.resolve('node_modules/.bin/pagefind.cmd');
execFileSync(bin, ['--site', dist, '--glob', '**/*.html', '--exclude-selectors', 'header,footer,nav'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});
console.log('Pagefind search index built successfully.');
