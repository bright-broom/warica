/*
 * 主な画面を一度に撮り、1枚の一覧にする。デザインを変えるときは、まずこれで見る。
 *   pnpm dev（別のターミナル。保存するとすぐ反映されるので、ビルドを待たない）
 *   pnpm screens before … 変える前に撮る
 *   pnpm screens after  … 変えた後に撮る（名前は自由）
 * artifacts/screens/<名前>/（Git 管理外）に、スマホ・PC・狭い画面と長い言語の3枚を出す。
 *   pnpm screens after --full … 下まで続く長い画面で撮る。見た目を変えない直しで、違いがないことを確かめるとき
 * SCREENS_URL=<URL> で、確認用 URL や本番も撮れる。
 */
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { palette, themeVariables } from '../src/design/theme';
import { guideExample } from '../src/content/guides';
import { loadPage } from '../src/i18n';
import type { Locale } from '../src/i18n/locales';
import { localizePath } from '../src/i18n/locales';
import { encodeSharedResult, toSharedResult } from '../src/lib/domain/share-link';
import { serializeState, STORAGE_KEY } from '../src/lib/persistence/storage';

type Screen = { path: string; locale?: Locale; empty?: boolean };
const base = process.env.SCREENS_URL ?? 'http://127.0.0.1:3000';
const args = process.argv.slice(2);
const full = args.includes('--full');
const out = `artifacts/screens/${args.find((value) => !value.startsWith('--')) ?? 'now'}${full ? '-full' : ''}`;
const example = async (locale: Locale) =>
  guideExample('ryokou', locale, (await loadPage(locale)).content);
const shared = `/share#${encodeSharedResult(toSharedResult(await example('ja')))}`;

const main: Screen[] = [
  { path: '/' },
  { path: '/payments', empty: true },
  { path: '/payments' },
  { path: '/result' },
  { path: '/events' },
  { path: shared },
  { path: '/about' },
  { path: '/keisan' },
];
const sheets: { name: string; width: number; height: number; screens: Screen[] }[] = [
  { name: 'phone', width: 390, height: 664, screens: main },
  { name: 'desktop', width: 1280, height: 800, screens: main },
  {
    // 崩れやすい組み合わせ：いちばん狭い幅で、長い言語と右から書く言語
    name: 'narrow',
    width: 320,
    height: 640,
    screens: [
      { path: '/', locale: 'de' },
      { path: '/payments', locale: 'ta' },
      { path: '/result', locale: 'de' },
      { path: '/result', locale: 'ar' },
    ],
  },
];

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
await mkdir(out, { recursive: true });
for (const { name, width, height, screens } of sheets) {
  const phone = width < 640;
  const images: string[] = [];
  const capture = async ({ path, locale = 'ja', empty }: Screen) => {
    const context = await browser.newContext({
      viewport: { width, height: full ? 2600 : height },
      deviceScaleFactor: 2,
      isMobile: phone,
      hasTouch: phone,
      locale,
      reducedMotion: 'reduce',
      serviceWorkers: 'block',
    });
    const state = await example(locale);
    await context.addInitScript(([key, raw]) => localStorage.setItem(key, raw), [
      STORAGE_KEY,
      serializeState(empty ? { ...state, payments: [] } : state),
    ] as const);
    const page = await context.newPage();
    await page.goto(base + localizePath(path, locale), { timeout: 60_000 });
    await page.locator('main h1').first().waitFor();
    // 開発サーバーが隅に出す印は写さない
    await page.addStyleTag({ content: 'nextjs-portal{display:none}' });
    // 開発サーバーは、theme.ts の色を変えても一部の画面に古い色を出し続ける。いまの色を直接渡す
    if (!process.env.SCREENS_URL)
      await page.evaluate((variables) => {
        for (const [key, value] of Object.entries(variables))
          document.documentElement.style.setProperty(key, String(value));
      }, themeVariables);
    await page.waitForTimeout(300);
    const image = await page.screenshot();
    await context.close();
    return `data:image/png;base64,${image.toString('base64')}`;
  };
  // 開発サーバーは初回に画面ごとの準備をするので、4つずつにする
  for (let i = 0; i < screens.length; i += 4)
    images.push(...(await Promise.all(screens.slice(i, i + 4).map(capture))));

  const columns = phone ? 4 : 2;
  const cell = phone ? 390 : 780;
  const sheet = await browser.newPage({
    viewport: { width: columns * (cell + 16) + 16, height: 600 },
    deviceScaleFactor: 1.3,
  });
  await sheet.setContent(
    `<body style="margin:0;padding:16px;display:grid;grid-template-columns:repeat(${columns},${cell}px);gap:16px;background:color-mix(in srgb,${palette.main} 18%,white)">${images
      .map((image) => `<img src="${image}" style="width:100%;display:block">`)
      .join('')}</body>`,
  );
  await sheet.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  await sheet.close();
  console.log(`${out}/${name}.png`);
}
await browser.close();
