import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import ts from 'typescript';

/*
 * 訳のファイル（src/i18n/messages・content）を、項目の名前を指定してまとめて書き換える。
 * ファイルの読み書きはせず、文字列だけを扱う。コマンドは i18n.mts。
 */
type Value = string | Readonly<Record<string, string>>;
/** 'messages.payments.amount' → 言語ごとの文。null は項目を消す */
export type Changes = Readonly<Record<string, Readonly<Record<string, Value>> | null>>;
/** 'messages/ja' → ファイルの中身 */
export type Sources = Readonly<Record<string, string>>;
/** 項目 → ほかの言語の訳を最後に確かめたときの、日本語の文の印 */
export type Reviewed = Readonly<Record<string, string>>;

const SOURCE = 'ja';
const PLURALS = ['zero', 'one', 'two', 'few', 'many', 'other'];

function rootOf(source: string) {
  const file = ts.createSourceFile('text.ts', source, ts.ScriptTarget.Latest, true);
  for (const statement of file.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    let value = statement.declarationList.declarations[0].initializer;
    while (value && ts.isAsExpression(value)) value = value.expression;
    if (value && ts.isObjectLiteralExpression(value)) return value;
  }
  throw new Error('No exported object found');
}
function propertiesOf(object: ts.ObjectLiteralExpression) {
  return object.properties.map((property) => {
    if (
      !ts.isPropertyAssignment(property) ||
      !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))
    )
      throw new Error(`Unsupported syntax: ${property.getText().slice(0, 40)}`);
    return { node: property, key: property.name.text, value: property.initializer };
  });
}
function valueOf(node: ts.Expression): Value | null {
  if (ts.isStringLiteralLike(node)) return node.text;
  if (!ts.isObjectLiteralExpression(node))
    throw new Error(`Unsupported value: ${node.getText().slice(0, 40)}`);
  const entries = propertiesOf(node);
  // 数で形が変わる文は、1つの項目として扱う
  if (!entries.some(({ key, value }) => key === 'other' && ts.isStringLiteralLike(value)))
    return null;
  return Object.fromEntries(
    entries.map(({ key, value }) => {
      if (!ts.isStringLiteralLike(value)) throw new Error(`Unsupported plural: ${key}`);
      return [key, value.text];
    }),
  );
}

/** ファイルにある項目と文の一覧 */
export function readTexts(source: string): Map<string, Value> {
  const texts = new Map<string, Value>();
  const visit = (object: ts.ObjectLiteralExpression, path: string) => {
    for (const { key, value } of propertiesOf(object)) {
      const text = valueOf(value);
      if (text === null) visit(value as ts.ObjectLiteralExpression, `${path}${key}.`);
      else texts.set(path + key, text);
    }
  };
  visit(rootOf(source), '');
  return texts;
}

/** 1つの項目を置き換える・足す・消す（null）。ほかの部分には触れない */
export function writeText(source: string, path: string, text: Value | null): string {
  const keys = path.split('.');
  if (!keys.every((key) => /^[A-Za-z]\w*$/.test(key))) throw new Error(`Invalid key: ${path}`);
  let object = rootOf(source);
  /** 消すとき、空のグループを残さないように、中身が1つだけのグループごと消す */
  let removed: ts.Node | undefined;
  for (const [index, key] of keys.entries()) {
    const last = index === keys.length - 1;
    const found = propertiesOf(object).find((property) => property.key === key);
    if (!found) {
      if (text === null) return source;
      const added = keys
        .slice(index)
        .reduceRight((inner, name) => `{ ${name}: ${inner} }`, JSON.stringify(text))
        .slice(1, -1);
      const end = object.properties.at(-1)?.getEnd();
      const at = end ?? object.getStart() + 1;
      return `${source.slice(0, at)}${end === undefined ? '' : ','}${added}${source.slice(at)}`;
    }
    const value = valueOf(found.value);
    if (!removed || object.properties.length > 1) removed = found.node;
    if (last) {
      if (value === null) throw new Error(`${path} is a group, not a text`);
      if (text !== null)
        return (
          source.slice(0, found.value.getStart()) +
          JSON.stringify(text) +
          source.slice(found.value.getEnd())
        );
      const comma = /^\s*,/.exec(source.slice(removed.getEnd()))?.[0].length ?? 0;
      return source.slice(0, removed.getFullStart()) + source.slice(removed.getEnd() + comma);
    }
    if (value !== null) throw new Error(`${path}: ${key} is a text, not a group`);
    object = found.value as ts.ObjectLiteralExpression;
  }
  return source;
}

const markOf = (text: Value) =>
  createHash('sha256').update(JSON.stringify(text)).digest('hex').slice(0, 8);

/** 日本語の全項目の印 */
export function marksOf(sources: Sources): Record<string, string> {
  const marks: [string, string][] = [];
  for (const [file, source] of Object.entries(sources)) {
    const [folder, locale] = file.split('/');
    if (locale !== SOURCE) continue;
    for (const [path, text] of readTexts(source)) marks.push([`${folder}.${path}`, markOf(text)]);
  }
  return Object.fromEntries(marks.sort(([a], [b]) => (a < b ? -1 : 1)));
}

/** 日本語が変わったのに、ほかの言語の訳を確かめていない項目。消えた項目の印が残っているときも含む */
export function unreviewed(sources: Sources, reviewed: Reviewed): string[] {
  const marks = marksOf(sources);
  return [...new Set([...Object.keys(marks), ...Object.keys(reviewed)])]
    .filter((key) => marks[key] !== reviewed[key])
    .sort();
}

const placeholders = (text: Value) =>
  [...(typeof text === 'string' ? text : text.other).matchAll(/\{\w+\}/g)]
    .map(String)
    .sort()
    .join();

function problemWith(locale: string, text: Value | undefined, original: Value): string | null {
  if (text === undefined) return 'missing';
  if (typeof text !== typeof original) return 'text and plural forms are mixed up';
  const forms = typeof text === 'string' ? [text] : Object.values(text);
  if (typeof text !== 'string' && !Object.keys(text).every((form) => PLURALS.includes(form)))
    return 'unknown plural form';
  if (!forms.every((form) => typeof form === 'string' && form.trim())) return 'empty';
  if (placeholders(text) !== placeholders(original))
    return `placeholders differ (${placeholders(original) || 'none'})`;
  // 日本語のアプリの画面の名前は、訳の中に引用することがある。丸ごと同じときだけ、訳し忘れとみなす
  const source = typeof original === 'string' ? [original] : Object.values(original);
  if (locale !== SOURCE && forms.some((form) => /[ぁ-んァ-ヶ]/.test(form) && source.includes(form)))
    return 'not translated';
  return null;
}

/**
 * 変更をすべて確かめてから、書き換えた中身を返す。1つでも問題があれば、何も変えずに全部の問題を知らせる。
 * 日本語だけを変えるときは、ほかの訳がそのままでよいことを keepOthers で明示する。
 */
export function applyChanges(
  sources: Sources,
  reviewed: Reviewed,
  changes: Changes,
  { keepOthers = false } = {},
): { sources: Sources; reviewed: Reviewed } {
  const next: Record<string, string> = { ...sources };
  const confirmed: Record<string, string> = { ...reviewed };
  const before = new Map(Object.entries(sources).map(([file, text]) => [file, readTexts(text)]));
  const problems: string[] = [];
  for (const [key, texts] of Object.entries(changes)) {
    const [folder, ...rest] = key.split('.');
    const path = rest.join('.');
    const locales = Object.keys(sources)
      .filter((file) => file.startsWith(`${folder}/`))
      .map((file) => file.slice(folder.length + 1));
    const old = before.get(`${folder}/${SOURCE}`)?.get(path);
    if (!locales.length || !path) {
      problems.push(`${key}: start with messages. or content.`);
      continue;
    }
    if (texts === null) {
      if (old === undefined) problems.push(`${key}: not found`);
      for (const locale of locales)
        next[`${folder}/${locale}`] = writeText(next[`${folder}/${locale}`], path, null);
      delete confirmed[key];
      continue;
    }
    const unknown = Object.keys(texts).filter((locale) => !locales.includes(locale));
    if (unknown.length) problems.push(`${key}: unknown language ${unknown.join(', ')}`);
    const original = texts[SOURCE] ?? old;
    if (original === undefined) {
      problems.push(`${key}: new texts need ${SOURCE}`);
      continue;
    }
    const left = locales.filter((locale) => locale !== SOURCE && !(locale in texts));
    const changed = old === undefined || markOf(original) !== markOf(old);
    if (old !== undefined && changed && left.length && !keepOthers)
      problems.push(
        `${key}: ${SOURCE} changed. Add ${left.join(', ')}, or pass --keep-others if they are still right`,
      );
    const found = new Map<string, string[]>();
    for (const locale of locales) {
      const file = `${folder}/${locale}`;
      const problem = problemWith(locale, texts[locale] ?? before.get(file)?.get(path), original);
      if (problem) found.set(problem, [...(found.get(problem) ?? []), locale]);
      else if (locale in texts && !isDeepStrictEqual(texts[locale], before.get(file)?.get(path)))
        next[file] = writeText(next[file], path, texts[locale]);
    }
    for (const [problem, where] of found) problems.push(`${key}: ${problem} [${where.join(', ')}]`);
    if (!left.length || (changed && keepOthers)) confirmed[key] = markOf(original);
  }
  if (problems.length) throw new Error(problems.join('\n'));
  return { sources: next, reviewed: confirmed };
}
