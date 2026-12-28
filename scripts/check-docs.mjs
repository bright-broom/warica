/* Markdown の中のリンクを調べる。ファイルと画像があるか、見出しへのリンクの行き先があるかを確かめる。 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

const files = execFileSync(
  'git',
  ['ls-files', '--cached', '--others', '--exclude-standard', '*.md'],
  { encoding: 'utf8' },
)
  .split('\n')
  .filter((file) => file && existsSync(file));
/** コードの例の中は、リンクとして扱わない */
const prose = (file) =>
  readFileSync(file, 'utf8')
    .replace(/^( *)(`{3,}|~{3,})[\s\S]*?^\1\2 *$/gm, '')
    .replace(/`[^`\n]*`/g, (code) => code.replace(/[[\]()#]/g, ''));

/** GitHub が見出しに付ける行き先の名前 */
function anchors(file) {
  const names = new Set();
  for (const [, heading] of prose(file).matchAll(/^#{1,6} +(.+?) *$/gm)) {
    const base = heading
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
      .replaceAll(' ', '-');
    let name = base;
    for (let n = 1; names.has(name); n++) name = `${base}-${n}`;
    names.add(name);
  }
  return names;
}

const errors = [];
let count = 0;
for (const file of files) {
  const links = prose(file).matchAll(/\]\(<?([^)>\s]+)>?[^)]*\)|\b(?:src|href)="([^"]+)"/g);
  for (const [, markdown, html] of links) {
    const link = markdown ?? html;
    if (/^[a-z][a-z+.-]*:/i.test(link)) continue;
    count += 1;
    const [path, hash] = decodeURIComponent(link).split('#');
    const target = path ? normalize(join(dirname(file), path)) : file;
    if (!existsSync(target)) errors.push(`${file}: missing file ${link}`);
    else if (hash && target.endsWith('.md') && statSync(target).isFile())
      if (!anchors(target).has(hash)) errors.push(`${file}: missing heading ${link}`);
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Docs: ${count} links in ${files.length} files are valid.`);
