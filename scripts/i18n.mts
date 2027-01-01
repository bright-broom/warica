/*
 * 45言語の文を、1回でまとめて直す。言語ごとのファイルを1つずつ開かなくてよい。
 *   pnpm -s i18n get messages.payments.amount … 全言語の文を JSON で出す
 *   pnpm i18n apply 変更.json                  … 全言語のファイルに書き込む（1つでも問題があれば何も書かない）
 *   pnpm i18n apply 変更.json --keep-others    … 日本語だけを直す（ほかの訳は、そのままで正しいと確かめたとき）
 *   pnpm i18n review messages.payments.amount  … 手で直した後、ほかの訳を確かめた印を付ける
 * JSON の形は get の出力と同じ。項目を null にすると、全言語から消す。
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { format, resolveConfig } from 'prettier';
import { applyChanges, marksOf, readTexts, type Changes, type Reviewed } from './translations';

const ROOT = 'src/i18n';
const REVIEWED = `${ROOT}/reviewed.json`;

const sources: Record<string, string> = {};
for (const folder of ['messages', 'content'])
  for (const name of (await readdir(`${ROOT}/${folder}`)).sort())
    if (name !== 'types.ts')
      sources[`${folder}/${name.replace('.ts', '')}`] = await readFile(
        `${ROOT}/${folder}/${name}`,
        'utf8',
      );
const reviewed: Reviewed = JSON.parse(await readFile(REVIEWED, 'utf8'));

async function save(path: string, text: string) {
  await writeFile(path, await format(text, { ...(await resolveConfig(path)), filepath: path }));
}
const sorted = (marks: Reviewed) =>
  JSON.stringify(Object.fromEntries(Object.entries(marks).sort(([a], [b]) => (a < b ? -1 : 1))));

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { 'keep-others': { type: 'boolean' } },
});
const [command, ...targets] = positionals;

try {
  if (!targets.length) throw new Error('Usage: pnpm i18n <get|apply|review> <key or file>...');
  if (command === 'get') {
    const found = targets.map((key) => {
      const [folder, ...path] = key.split('.');
      const texts = Object.entries(sources)
        .filter(([file]) => file.startsWith(`${folder}/`))
        .map(([file, source]) => [file.split('/')[1], readTexts(source).get(path.join('.'))]);
      if (!texts.some(([, text]) => text !== undefined)) throw new Error(`${key}: not found`);
      return [key, Object.fromEntries(texts)];
    });
    console.log(JSON.stringify(Object.fromEntries(found), null, 2));
  } else if (command === 'apply') {
    const changes: Changes = Object.assign(
      {},
      ...(await Promise.all(targets.map(async (file) => JSON.parse(await readFile(file, 'utf8'))))),
    );
    const next = applyChanges(sources, reviewed, changes, { keepOthers: values['keep-others'] });
    const changed = Object.entries(next.sources).filter(([file, text]) => sources[file] !== text);
    for (const [file, text] of changed) await save(`${ROOT}/${file}.ts`, text);
    await save(REVIEWED, sorted(next.reviewed));
    console.log(`Updated ${changed.length} files.`);
  } else if (command === 'review') {
    const marks = marksOf(sources);
    const next: Record<string, string> = { ...reviewed };
    for (const key of targets) {
      if (!(key in marks) && !(key in next)) throw new Error(`${key}: not found`);
      if (key in marks) next[key] = marks[key];
      else delete next[key];
    }
    await save(REVIEWED, sorted(next));
    console.log(`Reviewed ${targets.length} texts.`);
  } else throw new Error(`Unknown command: ${command}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
