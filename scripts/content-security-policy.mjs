/*
 * 書き出した HTML ごとに、動かしてよいものの一覧（Content Security Policy）を入れる。
 * 書き込まれたスクリプトの実行と、ほかのサイトへの送信を、ブラウザに止めてもらうため。
 * Next が HTML に直接書くスクリプトはページごとに違うので、内容の印（ハッシュ）で許可する。
 * frame-ancestors は HTML からは指定できないため、public/_headers に置く。
 * 受け取れなかった部品を取り直すスクリプト（src/lib/missing-file.ts）は、いちばん前へ移す。
 * Next は部品とデザインの読み込みを先に書くため、そのままではデザインを待つ間の失敗を見逃す。
 * iOS アプリ用の書き出しには入れない（アプリに同梱した画面だけを開き、Capacitor が自分のスクリプトを足すため）。
 */
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const HEAD = '<head><meta charSet="utf-8"/>';
const INLINE = /<script((?:\s[^>]*)?)>([\s\S]*?)<\/script[^>]*>/gi;
const RECOVERY = /<script>(?:(?!<\/script>)[\s\S])*?warica-missing-file[\s\S]*?<\/script>/;
const hash = (text) => `'sha256-${createHash('sha256').update(text).digest('base64')}'`;

function policy(html) {
  const scripts = [...html.matchAll(INLINE)]
    .filter(([, attributes]) => !/\ssrc=/i.test(attributes))
    .map(([, , text]) => hash(text));
  return Object.entries({
    // 書いていない種類は、すべて止める
    'default-src': ["'none'"],
    'script-src': ["'self'", ...new Set(scripts)],
    // 部品（ダイアログ・通知など）が、位置や大きさを style で書く
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:'],
    'font-src': ["'self'"],
    'connect-src': ["'self'"],
    'manifest-src': ["'self'"],
    'worker-src': ["'self'"],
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
    const recovery = html.match(RECOVERY)?.[0];
    if (!recovery) throw new Error(`Recovery script not found: ${path}`);
    const meta = `<meta http-equiv="Content-Security-Policy" content="${policy(html)}"/>`;
    await writeFile(
      path,
      html.replace(recovery, () => '').replace(HEAD, () => HEAD + meta + recovery),
    );
    pages += 1;
  }
  if (!pages) throw new Error('No pages found in out/');
  console.log(`Content security policy: ${pages} pages.`);
}
