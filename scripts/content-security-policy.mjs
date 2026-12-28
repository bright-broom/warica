/*
 * 書き出した HTML ごとに、動かしてよいものの一覧（Content Security Policy）を入れる。
 * 書き込まれたスクリプトの実行と、ほかのサイトへの送信を、ブラウザに止めてもらうため。
 * Next が HTML に直接書くスクリプトはページごとに違うので、内容の印（ハッシュ）で許可する。
 * frame-ancestors は HTML からは指定できないため、public/_headers に置く。
 * iOS アプリ用の書き出しには入れない（アプリに同梱した画面だけを開き、Capacitor が自分のスクリプトを足すため）。
 */
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const HEAD = '<head><meta charSet="utf-8"/>';
const INLINE = /<script((?:\s[^>]*)?)>([\s\S]*?)<\/script[^>]*>/gi;
const hash = (text) => `'sha256-${createHash('sha256').update(text).digest('base64')}'`;

function policy(html) {
  const scripts = [...html.matchAll(INLINE)]
    .filter(([, attributes]) => !/\ssrc=/i.test(attributes))
    .map(([, , text]) => hash(text));
  return Object.entries({
    'default-src': ["'self'"],
    'script-src': ["'self'", ...new Set(scripts)],
    // 部品（ダイアログ・通知など）が、位置や大きさを style で書く
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:'],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
  })
    .map(([name, values]) => `${name} ${values.join(' ')}`)
    .join('; ');
}

if (process.env.CAPACITOR_BUILD === '1') {
  console.log('Content security policy: skipped for the iOS app.');
} else {
  let pages = 0;
  for (const file of await readdir('out', { recursive: true })) {
    if (!file.endsWith('.html')) continue;
    const path = join('out', file);
    const html = await readFile(path, 'utf8');
    // 入れる場所が見つからないまま公開しないように、ここで止める
    if (html.split(HEAD).length !== 2) throw new Error(`Unexpected <head>: ${path}`);
    const meta = `<meta http-equiv="Content-Security-Policy" content="${policy(html)}"/>`;
    await writeFile(
      path,
      html.replace(HEAD, () => HEAD + meta),
    );
    pages += 1;
  }
  if (!pages) throw new Error('No pages found in out/');
  console.log(`Content security policy: ${pages} pages.`);
}
