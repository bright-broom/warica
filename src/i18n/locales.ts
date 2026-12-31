/**
 * 対応する言語。App Store Connect で登録できる50のローカリゼーションを、すべてどれかに割り当てる。
 * code は URL・html の lang・Intl に、appStore はストアの登録に使う。
 */
export const allLocales = [
  { code: 'ja', name: '日本語', appStore: ['ja'] },
  { code: 'en', name: 'English', appStore: ['en-US', 'en-GB', 'en-AU', 'en-CA'] },
  { code: 'zh-Hans', name: '简体中文', appStore: ['zh-Hans'] },
  { code: 'zh-Hant', name: '繁體中文', appStore: ['zh-Hant'] },
  { code: 'ko', name: '한국어', appStore: ['ko'] },
  { code: 'es', name: 'Español', appStore: ['es-ES', 'es-MX'] },
  { code: 'fr', name: 'Français', appStore: ['fr-FR', 'fr-CA'] },
  { code: 'de', name: 'Deutsch', appStore: ['de-DE'] },
  { code: 'it', name: 'Italiano', appStore: ['it'] },
  { code: 'pt-BR', name: 'Português (Brasil)', appStore: ['pt-BR'] },
  { code: 'pt-PT', name: 'Português (Portugal)', appStore: ['pt-PT'] },
  { code: 'nl', name: 'Nederlands', appStore: ['nl-NL'] },
  { code: 'sv', name: 'Svenska', appStore: ['sv'] },
  { code: 'da', name: 'Dansk', appStore: ['da'] },
  { code: 'nb', name: 'Norsk', appStore: ['no'] },
  { code: 'fi', name: 'Suomi', appStore: ['fi'] },
  { code: 'pl', name: 'Polski', appStore: ['pl'] },
  { code: 'cs', name: 'Čeština', appStore: ['cs'] },
  { code: 'sk', name: 'Slovenčina', appStore: ['sk'] },
  { code: 'sl', name: 'Slovenščina', appStore: ['sl-SI'] },
  { code: 'hr', name: 'Hrvatski', appStore: ['hr'] },
  { code: 'hu', name: 'Magyar', appStore: ['hu'] },
  { code: 'ro', name: 'Română', appStore: ['ro'] },
  { code: 'ca', name: 'Català', appStore: ['ca'] },
  { code: 'el', name: 'Ελληνικά', appStore: ['el'] },
  { code: 'tr', name: 'Türkçe', appStore: ['tr'] },
  { code: 'ru', name: 'Русский', appStore: ['ru'] },
  { code: 'uk', name: 'Українська', appStore: ['uk'] },
  { code: 'ar', name: 'العربية', appStore: ['ar-SA'], dir: 'rtl' },
  { code: 'he', name: 'עברית', appStore: ['he'], dir: 'rtl' },
  { code: 'ur', name: 'اردو', appStore: ['ur-PK'], dir: 'rtl' },
  { code: 'hi', name: 'हिन्दी', appStore: ['hi'] },
  { code: 'bn', name: 'বাংলা', appStore: ['bn-BD'] },
  { code: 'gu', name: 'ગુજરાતી', appStore: ['gu-IN'] },
  { code: 'kn', name: 'ಕನ್ನಡ', appStore: ['kn-IN'] },
  { code: 'ml', name: 'മലയാളം', appStore: ['ml-IN'] },
  { code: 'mr', name: 'मराठी', appStore: ['mr-IN'] },
  { code: 'or', name: 'ଓଡ଼ିଆ', appStore: ['or-IN'] },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', appStore: ['pa-IN'] },
  { code: 'ta', name: 'தமிழ்', appStore: ['ta-IN'] },
  { code: 'te', name: 'తెలుగు', appStore: ['te-IN'] },
  { code: 'th', name: 'ไทย', appStore: ['th'] },
  { code: 'vi', name: 'Tiếng Việt', appStore: ['vi'] },
  { code: 'id', name: 'Bahasa Indonesia', appStore: ['id'] },
  { code: 'ms', name: 'Bahasa Melayu', appStore: ['ms'] },
] as const satisfies readonly {
  code: string;
  name: string;
  appStore: readonly string[];
  dir?: 'rtl';
}[];

export type Locale = (typeof allLocales)[number]['code'];

/**
 * 翻訳がそろい、公開している言語。ここに入れるまで、URL・言語の選択・検索向けの指定・アプリの
 * どこにも出ない。messages と content の両方を訳してから加える（tests/unit/i18n.test.ts で確かめる）。
 */
const released: readonly Locale[] = [
  'ja',
  'en',
  'zh-Hans',
  'zh-Hant',
  'ko',
  'es',
  'fr',
  'de',
  'it',
  'pt-BR',
  'pt-PT',
  'nl',
  'sv',
  'da',
  'nb',
  'fi',
  'pl',
  'cs',
  'sk',
  'sl',
  'hr',
  'hu',
  'ro',
  'ca',
  'el',
  'tr',
  'ru',
  'uk',
  'ar',
  'he',
  'ur',
  'hi',
  'bn',
  'gu',
  'kn',
  'ml',
  'mr',
  'or',
  'pa',
  'ta',
  'te',
  'th',
  'vi',
  'id',
  'ms',
];
export const locales = allLocales.filter(({ code }) => released.includes(code));

/** これまでの URL（/、/payments など）で表示する言語。ほかの言語は /en/ のように先頭に付ける */
export const defaultLocale: Locale = 'ja';

/**
 * 端末の Intl が知らない言語は、端末の既定ではなく英語の書式にする。
 * アラビア語の数字は環境によって ١٢٣ と 123 に分かれるので、書き出した HTML と同じ 123 にそろえる。
 */
export const intlLocales = (locale: string): string[] => [
  locale === 'ar' ? 'ar-u-nu-latn' : locale,
  'en',
];

export const isLocale = (value: string): value is Locale =>
  locales.some(({ code }) => code === value);

export const directionOf = (locale: Locale): 'ltr' | 'rtl' =>
  locales.some((item) => item.code === locale && 'dir' in item) ? 'rtl' : 'ltr';

/** URL の先頭の言語を外したパスと、その言語 */
export function splitLocale(path: string): { locale: Locale; path: string } {
  const [, first = '', ...rest] = path.split('/');
  return first !== defaultLocale && isLocale(first)
    ? { locale: first, path: `/${rest.join('/')}` }
    : { locale: defaultLocale, path };
}

/** 金額と人数だけで1人分を出すページ */
export const calculatorPath = '/keisan';
/** 日本語にしかないページ。ほかの言語では、代わりに紹介のページを開く */
const japaneseOnlyPaths: readonly string[] = [calculatorPath];
export const isJapaneseOnly = (path: string): boolean => japaneseOnlyPaths.includes(path);

export function localizePath(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

/** 言語の指定を、この表の code に直す。文字や地域で分かれる言語と、古い書き方をそろえる */
function codeFor(tag: Intl.Locale): string {
  const { script, region } = tag.maximize();
  switch (tag.language) {
    case 'zh':
      return script === 'Hant' ? 'zh-Hant' : 'zh-Hans';
    case 'pt':
      return region === 'BR' ? 'pt-BR' : 'pt-PT';
    case 'no':
    case 'nn':
      return 'nb';
    case 'iw':
      return 'he';
    case 'in':
      return 'id';
    default:
      return tag.language;
  }
}

/** 端末の言語の並び（navigator.languages）から、対応している言語を選ぶ。なければ英語 */
export function matchLocale(preferred: readonly string[]): Locale {
  for (const tag of preferred) {
    let parsed: Intl.Locale;
    try {
      parsed = new Intl.Locale(tag);
    } catch {
      continue;
    }
    const code = codeFor(parsed);
    if (isLocale(code)) return code;
  }
  return 'en';
}
