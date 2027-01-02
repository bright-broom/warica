/*
 * iOS アプリ用の書き出しを確かめる。Web 版では何もしない。
 * 画面の文は言語ごとの1つのファイルから読むので（src/i18n/bundled.ts）、ファイルが欠けるとその言語の画面が出ない。
 * 同じ文をページごとに書き込む形に戻ると約70MBになるため、大きさも見る。
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const LIMIT_MB = 45;

if (process.env.CAPACITOR_BUILD === '1') {
  let bytes = 0;
  let pages = 0;
  const languages = new Set();
  const files = new Set(await readdir('out', { recursive: true }));
  for (const file of files) {
    const path = join('out', file);
    const info = await stat(path);
    if (!info.isFile()) continue;
    bytes += info.size;
    if (!file.endsWith('index.html') || file.startsWith('404')) continue;
    const html = await readFile(path, 'utf8');
    const language = html.match(/<html lang="([^"]+)"/)?.[1];
    const source = `messages/${language}.js`;
    if (!html.includes(`<script src="/${source}"></script>`) || !files.has(source))
      throw new Error(`Messages are not bundled: ${path}`);
    languages.add(language);
    pages += 1;
  }
  const size = bytes / 1e6;
  if (!pages) throw new Error('No pages found in out/');
  if (size > LIMIT_MB) throw new Error(`App bundle is too large: ${size.toFixed(1)} MB`);
  console.log(`App bundle: ${pages} pages, ${languages.size} languages, ${size.toFixed(1)} MB.`);
}
