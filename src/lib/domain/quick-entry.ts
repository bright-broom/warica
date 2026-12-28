import type { Currency } from './currency';
import { parseAmount } from './input';
import type { Member } from './types';

/** 「宿48000あおい」のような文から読んだ支払い1件。登録の前に、必ず画面で確かめてもらう */
export interface QuickEntry {
  /** 払った人。文から1人に決められないときは null */
  readonly payerId: string | null;
  readonly amount: number;
  readonly memo: string;
  readonly participantIds: readonly string[];
}

/** 一度に読む文字数。長いチャットの貼り付けで、入力のたびの読み取りが重くならないようにする */
export const MAX_QUICK_ENTRY_LENGTH = 2000;

type Token =
  | { type: 'name'; id: string; role: 'subject' | 'receiver' | null }
  | { type: 'amount'; value: number; each: boolean }
  | { type: 'filter'; ids: readonly string[]; only: boolean }
  | { type: 'text'; text: string };

/** 4万8千円・4万8000円・5千円・48,000円・¥48000・48000 */
const AMOUNT =
  /([¥$€£]\s*)?(\d{1,3}(?:,\d{3})+(?!\d)(?:\.\d+)?|\d+(?:\.\d+)?)(?:(万)(?:(\d)千)?(\d{1,4})?|(千)(\d{1,3})?)?\s*(円|ドル|ユーロ)?/y;
/** 後ろに付くと、金額ではなく人数・日付・時刻などになる語 */
const COUNTER = /^\s*(?:人|名|泊|日|月|年|時|分|次|軒|件|回|本|杯|個|枚|番|階|号|歳|%|[:/]|\d)/;
const HONORIFIC = /^(?:さん|ちゃん|くん|さま|君|様)/;
const EXCEPT =
  /^\s*(?:以外|抜き|ぬき|なし|無し|を?除(?:いて|く|き)|は(?:不参加|欠席|(?:飲|呑)まない|(?:飲んで|呑んで|食べて|来て|行って)い?ない))/;
const ONLY = /^\s*(?:だけ|のみ)/;
const SUBJECT = /^が/;
const RECEIVER = /^に/;
const JOINER = /^(?:と|や|・|&)/;
const VERB =
  /(?:を|が)?(?:支払い?|払っ|はらっ|立て替え|立替え?|たてかえ|出し)(?:てくれた|といた|ておいた|ました|った|た)?(?:よ|ね|から|ので|です)*|(?:でした|だった|かかった|です)(?:よ|ね)*/g;
/** 「1人1500円」は、入る人の数を掛けて合計にする */
const EACH = /(?<!\d)(?:1|一)人(?:あたり|当たり|につき)?\s*$/;
const CLOCK_OR_DATE = /\d{1,2}[:/]\d{1,2}/g;

const script = (char: string | undefined) =>
  !char
    ? ''
    : /\p{Script=Hiragana}/u.test(char)
      ? 'hiragana'
      : /[\p{Script=Katakana}ー]/u.test(char)
        ? 'katakana'
        : /\p{Script=Han}/u.test(char)
          ? 'han'
          : /\p{L}/u.test(char)
            ? 'letter'
            : '';
/** 同じ種類の文字が続くなら、1つの語の途中とみなす（「はるばる亭」の「はる」は名前ではない） */
const sameWord = (left: string | undefined, right: string | undefined) =>
  !!script(left) && script(left) === script(right);

function readAmount(text: string, at: number, currency: Currency) {
  AMOUNT.lastIndex = at;
  const match = AMOUNT.exec(text);
  if (!match) return null;
  const [all, symbol, base, man, sen, rest, thousand, below, unit] = match;
  const explicit = !!(symbol || man || thousand || unit);
  const end = at + all.length;
  if (/[\d:/.÷×*]/.test(text[at - 1] ?? '') || (!unit && COUNTER.test(text.slice(end))))
    return null;
  const plain = base.replaceAll(',', '');
  const written = man
    ? Math.round(Number(plain) * 10_000) + Number(sen ?? 0) * 1000 + Number(rest ?? 0)
    : thousand
      ? Math.round(Number(plain) * 1000) + Number(below ?? 0)
      : plain;
  const value = parseAmount(String(written), currency);
  return value ? { value, end, explicit, small: Number(plain) < 100 } : null;
}

function tokenize(text: string, members: readonly Member[], currency: Currency): Token[] {
  const names = members
    .map(({ id, name }) => ({ id, name: name.normalize('NFKC').trim() }))
    .filter(({ name }) => name)
    .sort((a, b) => b.name.length - a.name.length);
  const nameAt = (at: number, afterToken: boolean, particleBefore: boolean) =>
    names.find(({ name }) => {
      if (!text.startsWith(name, at)) return false;
      if (!afterToken && !particleBefore && sameWord(text[at - 1], name[0])) return false;
      const rest = text.slice(at + name.length);
      return (
        !sameWord(name.at(-1), rest[0]) ||
        /^[がはのとをに]/.test(rest) ||
        HONORIFIC.test(rest) ||
        EXCEPT.test(rest) ||
        ONLY.test(rest) ||
        (script(name.at(-1)) === 'han' && name.length > 1) ||
        (script(rest[0]) !== 'letter' && names.some((other) => rest.startsWith(other.name)))
      );
    });
  // 「2軒目 9600円」のように、単位付きの金額があるときは、単位のない小さな数を金額にしない
  let hasExplicit = false;
  for (let i = 0; i < text.length; i += 1)
    hasExplicit ||= !!readAmount(text, i, currency)?.explicit;

  const tokens: Token[] = [];
  let i = 0;
  while (i < text.length) {
    const previous = tokens.at(-1);
    const afterToken = !!previous && previous.type !== 'text';
    // 「3500円はりくが」の「は」の後ろ
    const particleBefore = previous?.type === 'text' && /^[はをと]$/.test(previous.text);
    // 「ゆいとはる」のようにつながった名前を、まとめて読む
    const group: string[] = [];
    let end = i;
    for (let at = i; ;) {
      const found = nameAt(at, afterToken || at !== i, particleBefore);
      if (!found) break;
      group.push(found.id);
      end = at + found.name.length;
      end += HONORIFIC.exec(text.slice(end))?.[0].length ?? 0;
      const joiner = JOINER.exec(text.slice(end));
      if (!joiner) break;
      at = end + joiner[0].length;
    }
    if (group.length) {
      const rest = text.slice(end);
      const filter = EXCEPT.exec(rest) ?? ONLY.exec(rest);
      if (filter) tokens.push({ type: 'filter', ids: group, only: ONLY.test(rest) });
      else
        for (const id of group)
          tokens.push({
            type: 'name',
            id,
            role: RECEIVER.test(rest)
              ? 'receiver'
              : group.length === 1 && SUBJECT.test(rest)
                ? 'subject'
                : null,
          });
      i = end + (filter?.[0].length ?? 0);
      continue;
    }
    const amount = readAmount(text, i, currency);
    if (amount && (amount.explicit || !amount.small || !hasExplicit)) {
      const each = previous?.type === 'text' && EACH.test(previous.text);
      if (each) previous.text = previous.text.replace(EACH, '');
      tokens.push({ type: 'amount', value: amount.value, each });
      i = amount.end;
      continue;
    }
    // 金額にしなかった数字は、途中から読み直さない
    const chunk = /^\d+/.exec(text.slice(i))?.[0] ?? text[i];
    if (previous?.type === 'text') previous.text += chunk;
    else tokens.push({ type: 'text', text: chunk });
    i += chunk.length;
  }
  return tokens;
}

/** 金額が複数ある文を、金額1つずつに分ける */
function divide(tokens: Token[]): Token[][] {
  const amounts = tokens.flatMap((token, i) => (token.type === 'amount' ? [i] : []));
  if (amounts.length < 2) return [tokens];
  const payerFirst = tokens.slice(0, amounts[0]).some(({ type }) => type === 'name');
  const parts: Token[][] = [];
  let start = 0;
  for (const at of amounts.slice(0, -1)) {
    let end = at + 1;
    // 金額の後ろに続く人は前の支払いのもの。先に人を書く文なら、次の支払いのもの
    for (; end < tokens.length; end += 1) {
      const token = tokens[end];
      if (token.type === 'filter' || (token.type === 'name' && !payerFirst)) continue;
      if (token.type === 'text' && !token.text.trim() && tokens[end + 1]?.type !== 'text') continue;
      break;
    }
    parts.push(tokens.slice(start, end));
    start = end;
  }
  parts.push(tokens.slice(start));
  // 「あおいが高速代4200円とガソリン5800円」は、どちらもあおいの支払い
  const subject = parts[0].find((token) => token.type === 'name' && token.role === 'subject');
  return subject
    ? parts.map((part) => (part.some(({ type }) => type === 'name') ? part : [subject, ...part]))
    : parts;
}

/** 名前と金額を除いた残りから、助詞と「払った」などを落として内容にする */
function readMemo(tokens: readonly Token[]): string {
  return tokens
    .map((token) => (token.type === 'text' ? token.text : '\0'))
    .join('')
    .replace(CLOCK_OR_DATE, ' ')
    .replace(VERB, '\0')
    .replace(/\0[がはのをにでと]+/g, '\0')
    .replace(/[がはをにで]+\s*(?=\0|$)/g, '')
    .replace(/÷\s*\d+/g, '')
    .replace(/[\0\s:]+/g, ' ')
    .trim()
    .slice(0, 100);
}

function toEntry(tokens: readonly Token[], members: readonly Member[]): QuickEntry | null {
  const amount = tokens.find((token) => token.type === 'amount');
  if (!amount) return null;
  const people = tokens.filter(
    (token) => token.type === 'name' && token.role !== 'receiver',
  ) as Extract<Token, { type: 'name' }>[];
  const subjects = people.filter(({ role }) => role === 'subject');
  const payers = new Set((subjects.length ? subjects : people).map(({ id }) => id));
  const filters = tokens.filter((token) => token.type === 'filter');
  const participantIds = members
    .map(({ id }) => id)
    .filter((id) => filters.every(({ ids, only }) => ids.includes(id) === only));
  return {
    payerId: payers.size === 1 ? [...payers][0] : null,
    amount: amount.each ? amount.value * participantIds.length : amount.value,
    memo: readMemo(tokens),
    participantIds,
  };
}

/**
 * 話し言葉やチャットの文から、支払いを読み取る。端末の中だけで処理し、通信しない。
 * 読めなかったところは推測で埋めず、払った人は null のまま返す。
 */
export function parseQuickEntry(
  input: string,
  members: readonly Member[],
  currency: Currency,
): QuickEntry[] {
  const entries: QuickEntry[] = [];
  for (const line of input.slice(0, MAX_QUICK_ENTRY_LENGTH).normalize('NFKC').split('\n')) {
    const parts: Token[][] = [];
    let pending: Token[] = [];
    for (const segment of line.split(/[、。;!?]|,(?!\d{3}(?!\d))|(?<!\d),/)) {
      const tokens = tokenize(segment, members, currency);
      if (tokens.some(({ type }) => type === 'amount')) {
        parts.push(...divide([...pending, ...tokens]));
        pending = [];
        continue;
      }
      // 金額のない部分は、直前の支払いの「ゆい以外」か、次の支払いの「あおいが」
      const last = parts.at(-1);
      const people = tokens.filter(({ type }) => type === 'filter' || type === 'name');
      if (
        last &&
        (people.some(({ type }) => type === 'filter') || !last.some(({ type }) => type === 'name'))
      )
        last.push(...people);
      else pending = people;
    }
    for (const part of parts) {
      const entry = toEntry(part, members);
      if (entry) entries.push(entry);
    }
  }
  return entries;
}
