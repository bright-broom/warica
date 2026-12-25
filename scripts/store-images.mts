/*
 * App Store のスクリーンショットと Web の OGP 画像を、実際の画面から作る。
 *   pnpm build && pnpm start（別のターミナル）
 *   pnpm images:store
 * ストア用は artifacts/store/（Git 管理外）、OGP は public/og.png に出す。
 * iOS と同じ書体になるよう、ストア用は macOS で実行する。
 */
import { mkdir, readFile } from 'node:fs/promises';
import { webkit, type Browser, type Page } from '@playwright/test';
import { palette } from '../src/design/theme';
import { encodeSharedResult, toSharedResult } from '../src/lib/domain/share-link';
import { serializeState, STORAGE_KEY } from '../src/lib/persistence/storage';
import { guides } from '../src/content/guides';

const base = 'http://127.0.0.1:3100';
const out = 'artifacts/store';
const event = guides[0].example;

type Shot = { name: string; caption: string; open: (page: Page) => Promise<void>; web?: boolean };
const shots: Shot[] = [
  {
    name: '1-result',
    caption: '誰が誰に、いくら送る？<br>記録するだけで分かる',
    open: async (page) => {
      await page.goto(`${base}/result`);
      await page.getByTestId('transfer-list').waitFor();
      await page.locator('#main').evaluate((main) => main.scrollTo({ top: 240 }));
    },
  },
  {
    name: '2-payments',
    caption: '立て替えたら<br>その場で1件ずつ記録',
    open: async (page) => {
      await page.goto(`${base}/payments`);
      await page.getByLabel('金額', { exact: true }).fill('9600');
      await page.getByLabel('何の支払い？').fill('夕食のお酒');
      await page.getByLabel('何の支払い？').blur();
    },
  },
  {
    name: '3-participants',
    caption: '飲まない人は<br>その会計だけ外せる',
    open: async (page) => {
      await page.goto(`${base}/payments`);
      await page.getByLabel('金額', { exact: true }).fill('9600');
      await page.getByLabel('何の支払い？').fill('夕食のお酒');
      await page.getByRole('checkbox', { name: 'ゆい', exact: true }).uncheck();
      await page.locator('#main').evaluate((main) => main.scrollTo({ top: 330 }));
    },
  },
  {
    name: '4-share',
    caption: '結果はリンクで送れる<br>友だちはアプリ不要',
    web: true,
    open: async (page) => {
      await page.goto(`${base}/share#${encodeSharedResult(toSharedResult(event))}`);
      await page.getByTestId('shared-transfers').waitFor();
    },
  },
  {
    name: '5-members',
    caption: 'ログインなし、広告なし<br>データは端末の中だけ',
    open: async (page) => {
      await page.goto(base);
      await page.getByTestId('member-list').waitFor();
    },
  },
];

async function capture(
  browser: Browser,
  shot: Shot,
  viewport: { width: number; height: number },
  scale: number,
) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: scale,
    isMobile: true,
    hasTouch: true,
    locale: 'ja-JP',
  });
  await context.addInitScript(
    ([key, raw, native]) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
      // Capacitor に iOS アプリの中だと判断させ、アプリと同じ表示にする
      if (native)
        Object.assign(window, { webkit: { messageHandlers: { bridge: { postMessage() {} } } } });
    },
    [STORAGE_KEY, serializeState(event), shot.web ? '' : '1'] as const,
  );
  const page = await context.newPage();
  await shot.open(page);
  await page.waitForTimeout(400);
  const image = await page.screenshot();
  await context.close();
  return `data:image/png;base64,${image.toString('base64')}`;
}

const font = `'Hiragino Sans','Noto Sans CJK JP','Noto Sans JP',sans-serif`;

async function compose(
  browser: Browser,
  html: string,
  viewport: { width: number; height: number },
  scale: number,
  path: string,
) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: scale });
  await page.setContent(
    `<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}body{font-family:${font};color:${palette.main};overflow:hidden}</style>${html}`,
  );
  await page.waitForTimeout(150);
  await page.screenshot({ path });
  await page.close();
}

const devices = [
  {
    id: 'iphone-6.9',
    w: 440,
    h: 956,
    scale: 3,
    screen: { width: 402, height: 850 },
    inner: 358,
    type: 33,
    shots: 5,
  },
  {
    id: 'iphone-6.3',
    w: 402,
    h: 874,
    scale: 3,
    screen: { width: 402, height: 806 },
    inner: 326,
    type: 30,
    shots: 5,
  },
  {
    id: 'ipad-13',
    w: 1032,
    h: 1376,
    scale: 2,
    screen: { width: 834, height: 1043 },
    inner: 860,
    type: 62,
    shots: 5,
  },
];

const browser = await webkit.launch();
if (!process.argv.includes('--og-only')) {
  await mkdir(out, { recursive: true });
  for (const device of devices) {
    for (const [index, shot] of shots.slice(0, device.shots).entries()) {
      const image = await capture(browser, shot, device.screen, 3);
      const phone = device.w < 600;
      const strip = phone ? 34 : 0;
      const background = index % 2 ? palette.sub : palette.accent;
      await compose(
        browser,
        `<div style="width:${device.w}px;height:${device.h}px;background:${background};text-align:center;padding-top:${phone ? 62 : 96}px">
          <h1 style="font-size:${device.type}px;line-height:1.4;font-weight:700;letter-spacing:-.01em">${shot.caption}</h1>
          <div style="width:${device.inner + 16}px;margin:${phone ? 34 : 60}px auto 0;padding:8px 8px 0;background:${palette.main};border-radius:${phone ? '50px 50px 0 0' : '36px 36px 0 0'}">
            <div style="background:color-mix(in srgb, ${palette.accent} 12%, ${palette.sub});border-radius:${phone ? '42px 42px 0 0' : '28px 28px 0 0'};overflow:hidden">
              ${strip ? `<div style="height:${strip}px;padding-top:10px"><div style="width:84px;height:23px;margin:auto;border-radius:12px;background:${palette.main}"></div></div>` : ''}
              <img src="${image}" style="display:block;width:100%">
            </div>
          </div>
        </div>`,
        { width: device.w, height: device.h },
        device.scale,
        `${out}/${device.id}-${shot.name}.png`,
      );
    }
  }
}
const icon = `data:image/svg+xml;base64,${(await readFile('public/brand-icon.svg')).toString('base64')}`;
const preview = await capture(browser, shots[3], { width: 402, height: 640 }, 2);
await compose(
  browser,
  `<div style="width:1200px;height:630px;background:${palette.accent};display:flex;align-items:center;gap:56px;padding:0 0 0 76px;overflow:hidden">
    <div style="flex:1">
      <div style="display:flex;align-items:center;gap:18px"><img src="${icon}" style="width:64px;border:2px solid ${palette.main};border-radius:16px"><span style="font-size:42px;font-weight:700">WARICA</span></div>
      <p style="font-size:58px;line-height:1.35;font-weight:700;margin-top:34px">誰が誰に、<br>いくら送る？</p>
      <p style="font-size:28px;line-height:1.6;margin-top:24px">立て替えを記録するだけの<br>無料の割り勘アプリ</p>
    </div>
    <div style="width:470px;margin:90px 60px 0 0;align-self:flex-start;padding:8px;background:${palette.main};border-radius:36px"><img src="${preview}" style="display:block;width:100%;border-radius:28px"></div>
  </div>`,
  { width: 1200, height: 630 },
  1,
  'public/og.png',
);
await browser.close();
