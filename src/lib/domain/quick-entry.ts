import { SAME_NAME, UNITS } from '@/i18n/quick-entry-units';
import { currencies, type Currency } from './currency';
import { parseAmount } from './input';
import type { Member } from './types';

/** 「宿48000あおい」のような文から読んだ支払い1件。登録の前に、必ず画面で確かめてもらう */
export interface QuickEntry {
  /** 払った人。文から1人に決められないときは null */
  readonly payerId: string | null;
  /** currency の最小単位 */
  readonly amount: number;
  /** 文に書かれた通貨。書かれていなければ、イベントの通貨 */
  readonly currency: Currency;
  readonly memo: string;
  readonly participantIds: readonly string[];
}

/** 一度に読む文字数。長いチャットの貼り付けで、入力のたびの読み取りが重くならないようにする */
export const MAX_QUICK_ENTRY_LENGTH = 2000;

type Token =
  | { type: 'name'; id: string; role: 'subject' | 'receiver' | null }
  | { type: 'amount'; value: number; currency: Currency; each: boolean }
  | { type: 'filter'; ids: readonly string[]; only: boolean }
  | { type: 'text'; text: string };

const CODES = currencies.join('|');
const UNIT = `${UNITS.map(([pattern]) => pattern).join('|')}|(?:${CODES})(?![A-Za-z])`;
const READ_UNIT = UNITS.map(
  ([pattern, currency]) => [new RegExp(`^(?:${pattern})$`), currency] as const,
);
function readUnit(text: string, own: Currency): Currency {
  if (SAME_NAME[text]?.includes(own)) return own;
  const code = text.toUpperCase();
  return (
    currencies.find((currency) => currency === code) ??
    READ_UNIT.find(([pattern]) => pattern.test(text))?.[1] ??
    own
  );
}

/** 4万8千円・4万8000円・5千円・48,000円・¥48000・48000・30ドル・USD 30 */
const NUMBER = /(\d+(?:\.\d+)?)(?:(万)(?:(\d)千)?(\d{1,4})?|(千)(\d{1,3})?)?/;
const AMOUNT = new RegExp(`(?:(${UNIT})\\s*)?${NUMBER.source}(?:\\s*(${UNIT}))?`, 'yi');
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
const EACH = /(^|\D)(?:1|一)人(?:あたり|当たり|につき)?\s*$/;
const CLOCK_OR_DATE = /\d{1,2}[:/]\d{1,2}/g;

const KANJI_DIGITS: Record<string, number> = {
  〇: 0,
  一: 1,
  二: 2,
  三: 3,
  四: 4,
  五: 5,
  六: 6,
  七: 7,
  八: 8,
  九: 9,
};
const KANJI_UNITS: Record<string, number> = { 十: 10, 百: 100, 千: 1000, 万: 10_000 };
/** 三千円・二万五千円。「百円ショップ」のような店の呼び名は、金額にしない */
const KANJI_AMOUNT =
  /[〇一二三四五六七八九十百千万]+(?=\s*(?:円(?!ショップ|均一|玉)|ドル|ユーロ|ポンド|ウォン|バーツ))/g;
function fromKanji(text: string): string {
  let total = 0;
  let section = 0;
  let digit = 0;
  for (const char of text) {
    const unit = KANJI_UNITS[char];
    if (unit === 10_000) {
      total += (section + digit || 1) * unit;
      section = digit = 0;
    } else if (unit) {
      section += (digit || 1) * unit;
      digit = 0;
    } else digit = digit * 10 + KANJI_DIGITS[char];
  }
  return String(total + section + digit);
}
/** 全角・漢数字・桁区切りを、同じ形の数字にそろえる */
const normalizeNumbers = (line: string) =>
  line
    .replace(KANJI_AMOUNT, (match, at: number) =>
      /[\d万千]/.test(line[at - 1] ?? '') ? match : fromKanji(match),
    )
    .replace(/\d+(?:,\d{3})+(?!\d)/g, (match) =>
      /^\d{1,3},/.test(match) ? match.split(',').join('') : match,
    );
/** 音声入力やチャットで変わりやすい、ひらがなとカタカナの違いをなくす。文字数は変えない */
const toHiragana = (text: string) =>
  text.replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));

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
  const written = man
    ? Math.round(Number(base) * 10_000) + Number(sen ?? 0) * 1000 + Number(rest ?? 0)
    : thousand
      ? Math.round(Number(base) * 1000) + Number(below ?? 0)
      : base;
  const mark = unit ?? symbol;
  const own = mark ? readUnit(mark, currency) : currency;
  const value = parseAmount(String(written), own);
  return value ? { value, currency: own, end, explicit, small: Number(base) < 100 } : null;
}

function tokenize(text: string, members: readonly Member[], currency: Currency): Token[] {
  const names = members
    .map(({ id, name }) => ({ id, name: name.normalize('NFKC').trim() }))
    .filter(({ name }) => name)
    .sort((a, b) => b.name.length - a.name.length);
  const folded = toHiragana(text);
  const nameAt = (at: number, afterToken: boolean, particleBefore: boolean) => {
    const fits = (name: string) => {
      const last = text[at + name.length - 1];
      const rest = text.slice(at + name.length);
      if (!afterToken && !particleBefore && sameWord(text[at - 1], text[at])) return false;
      return (
        !sameWord(last, rest[0]) ||
        /^[がはのとをに]/.test(rest) ||
        HONORIFIC.test(rest) ||
        EXCEPT.test(rest) ||
        ONLY.test(rest) ||
        (script(last) === 'han' && name.length > 1) ||
        (script(rest[0]) !== 'letter' &&
          names.some((other) => toHiragana(rest).startsWith(toHiragana(other.name))))
      );
    };
    return (
      names.find(({ name }) => text.startsWith(name, at) && fits(name)) ??
      names.find(({ name }) => folded.startsWith(toHiragana(name), at) && fits(name))
    );
  };
  // 「2軒目 9600円」のように、単位付きの金額があるときは、単位のない小さな数を金額にしない
  let hasExplicit = false;
  for (let i = 0; i < text.length; i += 1)
    hasExplicit ||= !!readAmount(text, i, currency)?.explicit;

  const tokens: Token[] = [];
  let i = 0;
  while (i < text.length) {
    const previous = tokens[tokens.length - 1] as Token | undefined;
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
      if (each) previous.text = previous.text.replace(EACH, '$1');
      tokens.push({ type: 'amount', value: amount.value, currency: amount.currency, each });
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
    currency: amount.currency,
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
    for (const segment of normalizeNumbers(line).split(/[、。;!?,]/)) {
      const tokens = tokenize(segment, members, currency);
      if (tokens.some(({ type }) => type === 'amount')) {
        parts.push(...divide([...pending, ...tokens]));
        pending = [];
        continue;
      }
      // 金額のない部分は、直前の支払いの「ゆい以外」か、次の支払いの「あおいが」
      const last = parts[parts.length - 1];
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
