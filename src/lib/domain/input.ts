import { fractionDigits, type Currency } from './currency';

/**
 * 金額欄に入れられる文字数。いちばん長い金額に、桁区切りと前後の空白の余裕を持たせた値。
 * これより長い貼り付けは切り詰め、読み戻せない下書きを作らない（WAR-002）。
 */
export const MAX_AMOUNT_INPUT_LENGTH = 20;

/** アラビア・ペルシア・インド系の数字を半角にする。全角は NFKC で半角になる */
const toAsciiDigits = (value: string) =>
  value.replace(/\p{Nd}/gu, (digit) => {
    const code = digit.codePointAt(0)!;
    let zero = code;
    while (/\p{Nd}/u.test(String.fromCodePoint(zero - 1)) && code - zero < 9) zero -= 1;
    return String(code - zero);
  });

/** 数字を半角にそろえ、正しく3桁で区切られた整数の貼り付けから区切りを外す。丸めはしない。 */
export function normalizeAmountInput(value: string): string {
  const normalized = toAsciiDigits(value.normalize('NFKC'))
    .replace(/\u066b/g, '.')
    .replace(/\u066c/g, ',')
    .trim()
    .slice(0, MAX_AMOUNT_INPUT_LENGTH);
  return /^\d{1,3}(,\d{3})+(\.\d*)?$/.test(normalized)
    ? normalized.replaceAll(',', '')
    : normalized;
}

/**
 * 入力を最小単位の整数として読む。10進の数字と、小数のある通貨の小数点（. か ,）だけを受け付け、
 * `Number()` が解釈する指数（1e3）・16進（0x10）・符号・空白は金額として扱わない（WAR-001）。
 * 小数が通貨の桁数より多いときも、丸めずに誤りとする。
 */
export function parseAmount(value: string, currency: Currency): number | null {
  const digits = fractionDigits(currency);
  const match = /^(\d+)(?:[.,](\d*))?$/.exec(normalizeAmountInput(value));
  if (!match) return null;
  const [, whole, fraction] = match;
  if (fraction !== undefined && (digits === 0 || fraction.length > digits)) return null;
  const amount = Number(whole + (fraction ?? '').padEnd(digits, '0'));
  return Number.isSafeInteger(amount) ? amount : null;
}

/** 保存した金額を、入力欄で直せる文字に戻す */
export function amountToInput(amount: number, currency: Currency): string {
  const digits = fractionDigits(currency);
  if (!digits) return String(amount);
  const text = String(amount).padStart(digits + 1, '0');
  const fraction = text.slice(-digits);
  return Number(fraction) ? `${text.slice(0, -digits)}.${fraction}` : text.slice(0, -digits);
}
