/*
 * App Store の検索結果の画像と、製品ページのヘッダを、実際の画面から作る（iOS 27 以降で表示される）。
 *   pnpm build && pnpm start（別のターミナル）
 *   pnpm images:creative ja en
 * artifacts/store/<言語>/creative-*.png（Git 管理外）に出す。
 * 大きさと、どの端末でも切れない範囲は Apple の指定に合わせる：
 * https://developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications/
 * 料金・割引・順位・URL は入れない。検索では幅365ptほどに縮むので、文は見出しだけにする。
 */
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { guideExample } from '../src/content/guides';
import { palette } from '../src/design/theme';
import { loadPage } from '../src/i18n';
import { directionOf, isLocale, localizePath } from '../src/i18n/locales';
import { encodeSharedResult, toSharedResult } from '../src/lib/domain/share-link';

const base = process.env.STORE_BASE_URL ?? 'http://127.0.0.1:3100';
const placements = [
  { name: 'search', width: 3840, height: 2560, safe: { x: 836, y: 765, w: 2168, h: 1030 } },
  { name: 'header', width: 3840, height: 1646, safe: { x: 1097, y: 493, w: 1646, h: 661 } },
] as const;

const requested = process.argv.slice(2).filter(isLocale);
const browser = await chromium.launch({ channel: 'chrome' });
for (const locale of requested.length ? requested : (['ja'] as const)) {
  const { content } = await loadPage(locale);
  // 3人の見本。送金を2件にして、縮んでも読める大きさにする
  const sample = guideExample('hasuu', locale, content);
  const event = {
    ...sample,
    payments: sample.payments.map((payment) => ({ ...payment, amount: payment.amount * 12 })),
  };
  const context = await browser.newContext({
    viewport: { width: 350, height: 900 },
    deviceScaleFactor: 6,
    isMobile: true,
    locale,
    serviceWorkers: 'block',
  });
  const screen = await context.newPage();
  await screen.goto(
    `${base}${localizePath('/share', locale)}#${encodeSharedResult(toSharedResult(event))}`,
  );
  const list = screen.getByTestId('shared-transfers');
  await list.waitFor();
  await screen.waitForTimeout(400);
  const transfers = `data:image/png;base64,${(await list.screenshot()).toString('base64')}`;
  await context.close();

  const directory = `artifacts/store/${locale}`;
  await mkdir(directory, { recursive: true });
  for (const { name, width, height, safe } of placements) {
    const page = await browser.newPage({ viewport: { width, height } });
    const gap = safe.w * 0.05;
    const card = safe.w * 0.5;
    await page.setContent(`<!doctype html><html lang="${locale}" dir="${directionOf(locale)}"><meta charset="utf-8">
<style>
*{box-sizing:border-box;margin:0}
body{width:${width}px;height:${height}px;overflow:hidden;background:${palette.accent};color:${palette.main};font-family:'Hiragino Sans','Noto Sans CJK JP',sans-serif}
.safe{position:absolute;left:${safe.x}px;top:${safe.y}px;width:${safe.w}px;height:${safe.h}px;display:flex;align-items:center;gap:${gap}px}
h1{flex:1;min-width:0;font-weight:900;line-height:1.3;font-size:${safe.h * 0.24}px;letter-spacing:-.02em}
h1 span{display:block;word-break:keep-all}
.card{flex:none;background:${palette.sub};border-radius:${safe.h * 0.08}px;padding:${safe.h * 0.04}px ${safe.h * 0.05}px;box-shadow:0 0 0 ${safe.h * 0.012}px ${palette.main}}
.card img{display:block;width:${card - safe.h * 0.1}px}
.dot{position:absolute;border-radius:50%;background:color-mix(in srgb,${palette.sub} 38%,transparent)}
</style>
<i class="dot" style="width:${height * 0.9}px;height:${height * 0.9}px;left:${-height * 0.35}px;top:${-height * 0.3}px"></i>
<i class="dot" style="width:${height * 0.7}px;height:${height * 0.7}px;right:${-height * 0.2}px;bottom:${-height * 0.3}px"></i>
<div class="safe"><h1><span>${content.about.heading.replace(/[、，]/g, '$&<wbr>')}</span></h1><div class="card"><img src="${transfers}"></div></div>`);
    // 長い言語は、範囲に収まるまで見出しを小さくする
    await page.evaluate(
      ([limit, lines]) => {
        const title = document.querySelector('h1')!;
        for (let size = parseFloat(getComputedStyle(title).fontSize); size > 40; size -= 4) {
          title.style.fontSize = `${size}px`;
          const lineHeight = parseFloat(getComputedStyle(title).lineHeight);
          if (
            title.scrollWidth <= title.clientWidth &&
            title.offsetHeight <= Math.min(limit, lineHeight * lines + 4)
          )
            break;
        }
      },
      [safe.h, /[、，]/.test(content.about.heading) ? 2 : 4] as const,
    );
    await page.waitForTimeout(200);
    await page.screenshot({ path: `${directory}/creative-${name}.png` });
    await page.close();
  }
}
await browser.close();
