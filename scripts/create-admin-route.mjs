import { mkdir, copyFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const source = resolve('dist/index.html');
const target = resolve('dist/admin/reviews/index.html');

await mkdir(dirname(target), { recursive: true });
await copyFile(source, target);
console.log('Created static entrypoint: /admin/reviews');
