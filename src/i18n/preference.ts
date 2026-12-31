import {
  defaultLocale,
  isJapaneseOnly,
  isLocale,
  localizePath,
  matchLocale,
  splitLocale,
  type Locale,
} from './locales';

const LOCALE_KEY = 'warica-locale';

export function savedLocale(): Locale | null {
  try {
    const value = window.localStorage.getItem(LOCALE_KEY);
    return value && isLocale(value) ? value : null;
  } catch {
    return null;
  }
}

/** 選んだ言語を覚えて、同じ画面をその言語で開く。html の lang と文字の向きごと替えるため、読み込み直す */
export function openInLanguage(locale: Locale, path: string, remember = true): void {
  try {
    if (remember) window.localStorage.setItem(LOCALE_KEY, locale);
  } catch {
    /* 覚えられなくても、いまの表示は切り替える */
  }
  const url = new URL(window.location.href);
  const target = splitLocale(path.replace(/(.)\/$/, '$1')).path;
  url.pathname = localizePath(
    locale !== defaultLocale && isJapaneseOnly(target) ? '/about' : target,
    locale,
  );
  window.location.assign(url);
}

/** 選んだ言語、なければ端末の言語 */
export const preferredLocale = (): Locale =>
  savedLocale() ?? matchLocale(window.navigator.languages);
