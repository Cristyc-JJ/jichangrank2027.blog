import { execFileSync } from 'node:child_process';
import path from 'node:path';

const isWin = process.platform === 'win32';
const dist = path.resolve('src/.vitepress/dist');
const bin = path.resolve('node_modules/.bin', isWin ? 'pagefind.cmd' : 'pagefind');

execFileSync(bin, ['--site', dist, '--glob', '**/*.html', '--exclude-selectors', 'header,footer,nav'], {
  stdio: 'inherit',
  shell: isWin,
});
console.log('Pagefind search index built successfully.');
