/*
 * 書き出したファイルの名前から、カッコを取り除く。
 * Next は app/(ja) や app/[locale] を、そのままチャンクの名前に使う。Cloudflare はカッコ入りの URL を
 * 書き換えて転送するため、転送が繰り返されて画面が動かなくなる（2026-12-27 に本番で発生）。
 */
import { readdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const UNSAFE = /[()[\]]|%28|%29|%5B|%5D/gi;
const safe = (path) => path.replace(UNSAFE, '_');
const REFERENCE = /static\/chunks\/app\/[^"'\\\s<>]+?\.js/g;

async function walk(directory, visit) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path, visit);
    await visit(path, entry);
  }
}

let renamed = 0;
await walk('out', async (path, entry) => {
  if (entry.isFile() && /\.(?:html|txt|js)$/.test(path)) {
    const text = await readFile(path, 'utf8');
    const next = text.replace(REFERENCE, safe);
    if (next !== text) await writeFile(path, next);
  }
});
await walk('out/_next', async (path, entry) => {
  const name = safe(entry.name);
  if (name === entry.name) return;
  await rename(path, join(path, '..', name));
  renamed += 1;
});
await walk('out', async (path) => {
  UNSAFE.lastIndex = 0;
  if (UNSAFE.test(path)) throw new Error(`Unsafe file name: ${path}`);
});
console.log(`Chunk names: ${renamed} paths made safe for Cloudflare.`);
