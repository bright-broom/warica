/*
 * App Store のスクリーンショットと Web の OGP 画像を、実際の画面から作る。
 *   pnpm build && pnpm start（別のターミナル）
 *   pnpm images:store          … 全言語
 *   pnpm images:store ja en    … 言語を選ぶ
 *   pnpm images:store --og-only … OGP だけ
 * ストア用は artifacts/store/<言語>/（Git 管理外）、OGP は public/og.png に出す。
 * 見出しと画面の文は、すべて src/i18n の訳を使う。
 * iOS と同じ書体になるよう、ストア用は macOS で実行する。
 */
import { mkdir, readFile } from 'node:fs/promises';
import { webkit, type Browser, type Page } from '@playwright/test';
import { guideExample } from '../src/content/guides';
import { palette } from '../src/design/theme';
import type { Content } from '../src/i18n/content/types';
import { loadMessages, loadPage } from '../src/i18n';
import { directionOf, isLocale, locales, localizePath, type Locale } from '../src/i18n/locales';
import { defaultCurrency, fractionDigits } from '../src/lib/domain/currency';
import { encodeSharedResult, toSharedResult } from '../src/lib/domain/share-link';
import { serializeState, STORAGE_KEY } from '../src/lib/persistence/storage';
import { toShared } from '../src/lib/together/merge';
import { deriveKeys, seal } from '../src/lib/together/room';
import type { WarikanState } from '../src/lib/domain/types';

const SAMPLE_SECRET = 'WARICA-sample-image-00';
const base = 'http://127.0.0.1:3100';
const out = 'artifacts/store';

type Scene = {
  locale: Locale;
  content: Content;
  messages: Awaited<ReturnType<typeof loadMessages>>;
  event: WarikanState;
};
type Shot = {
  name: string;
  caption: (scene: Scene) => string;
  open: (page: Page, scene: Scene) => Promise<void>;
  web?: boolean;
  /** 共有しているイベントとして開く。サーバーの代わりに、同じ内容を暗号化して返す */
  room?: boolean;
};
const at = (scene: Scene, path: string) => base + localizePath(path, scene.locale);
async function fillExpense(page: Page, scene: Scene) {
  const { payments: labels } = scene.messages;
  const { amount, memo } = scene.event.payments[2];
  const currency = scene.event.currency ?? defaultCurrency;
  await page.goto(at(scene, '/payments'));
  await page.getByLabel(labels.amount, { exact: true }).fill(
    new Intl.NumberFormat(scene.locale, {
      minimumFractionDigits: fractionDigits(currency),
      useGrouping: false,
    }).format(amount / 10 ** fractionDigits(currency)),
  );
  await page.getByLabel(labels.memo).fill(memo);
  await page.getByLabel(labels.memo).blur();
}
const shots: Shot[] = [
  {
    name: '1-result',
    caption: ({ content }) => content.about.heading,
    open: async (page, scene) => {
      await page.goto(at(scene, '/result'));
      const list = page.getByTestId('transfer-list');
      await list.waitFor();
      await list.evaluate((element) => {
        const main = document.querySelector('#main');
        const above = element.previousElementSibling;
        if (main && above)
          main.scrollTop +=
            above.getBoundingClientRect().top - main.getBoundingClientRect().top - 16;
      });
    },
  },
  {
    name: '2-together',
    caption: ({ content }) => content.about.features.link.title,
    room: true,
    open: async (page, scene) => {
      await page.goto(at(scene, '/events'));
      await page.getByRole('button', { name: scene.messages.together.code }).click();
      const code = page.getByRole('img', { name: scene.messages.together.code });
      await code.waitFor();
      // 同期が終わっていない・失敗した表示を、ストアの画像に残さない
      await page.getByText(scene.messages.together.synced, { exact: true }).waitFor();
      await code.evaluate((element) => {
        const main = document.querySelector('#main');
        const panel = element.closest('[data-slot="card"]') ?? element;
        if (main)
          main.scrollTop +=
            panel.getBoundingClientRect().top - main.getBoundingClientRect().top - 16;
      });
    },
  },
  {
    name: '3-payments',
    caption: ({ content }) => content.about.steps.payments,
    open: async (page, scene) => {
      await fillExpense(page, scene);
    },
  },
  {
    name: '4-split',
    caption: ({ content }) => content.about.features.fair.title,
    open: async (page, scene) => {
      await fillExpense(page, scene);
      await page
        .getByRole('checkbox', { name: scene.event.members[3].name, exact: true })
        .uncheck();
      await page.locator('#main').evaluate((main) => main.scrollTo({ top: 330 }));
    },
  },
  {
    name: '5-share',
    caption: ({ content }) => content.about.steps.send,
    web: true,
    open: async (page, scene) => {
      await page.goto(`${at(scene, '/share')}#${encodeSharedResult(toSharedResult(scene.event))}`);
      await page.getByTestId('shared-transfers').waitFor();
    },
  },
  {
    name: '6-members',
    caption: ({ content }) => content.about.privacyTitle,
    open: async (page, scene) => {
      await page.goto(at(scene, '/'));
      await page.getByTestId('member-list').waitFor();
    },
  },
];

async function capture(
  browser: Browser,
  shot: Shot,
  scene: Scene,
  viewport: { width: number; height: number },
  scale: number,
) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: scale,
    isMobile: true,
    hasTouch: true,
    locale: scene.locale,
  });
  // 見本の合言葉。画像の QR コードを読んでも、実在するイベントは開かない
  const event = shot.room ? { ...scene.event, room: SAMPLE_SECRET } : scene.event;
  if (shot.room) {
    const body = Buffer.from(
      await seal((await deriveKeys(SAMPLE_SECRET)).key, toShared(scene.event)),
    );
    await context.route('**/api/rooms/*', (route) =>
      route.fulfill({
        body,
        headers: {
          'Room-Revision': '1',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': '*, Authorization, Room-Revision',
          'Access-Control-Expose-Headers': 'Room-Revision',
        },
      }),
    );
  }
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
  await shot.open(page, scene);
  await page.waitForTimeout(400);
  const image = await page.screenshot();
  await context.close();
  return `data:image/png;base64,${image.toString('base64')}`;
}

const font = (locale: Locale) =>
  ({ 'zh-Hans': `'PingFang SC',`, 'zh-Hant': `'PingFang TC',`, ko: `'Apple SD Gothic Neo',` })[
    locale as string
  ] ?? (locale === 'ja' ? `'Hiragino Sans','Noto Sans CJK JP','Noto Sans JP',` : `'Avenir Next',`);

/** 日本語と中国語は、語の途中で折り返さず、読点の後で改行する */
const lines = (text: string) =>
  /[、，]/.test(text)
    ? `<span style="word-break:keep-all">${text.replace(/[、，]/g, '$&<wbr>')}</span>`
    : text;

async function compose(
  browser: Browser,
  locale: Locale,
  html: string,
  viewport: { width: number; height: number },
  scale: number,
  path: string,
) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: scale });
  await page.setContent(
    `<!doctype html><html lang="${locale}" dir="${directionOf(locale)}"><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}body{font-family:${font(locale)}sans-serif;color:${palette.main};overflow:hidden}</style>${html}`,
  );
  // 見出しが長い言語は、2行に収まるまで字を小さくする
  await page.evaluate(() => {
    const title = document.querySelector('h1');
    const text = title?.firstElementChild;
    if (!title || !text) return;
    for (let size = parseFloat(getComputedStyle(title).fontSize); size > 12; size -= 1) {
      title.style.fontSize = `${size}px`;
      const twoLines = parseFloat(getComputedStyle(title).lineHeight) * 2.5;
      if (text.getBoundingClientRect().height < twoLines && title.scrollWidth <= title.clientWidth)
        break;
    }
  });
  await page.waitForTimeout(150);
  await page.screenshot({ path, ...(path.endsWith('.jpg') ? { type: 'jpeg', quality: 90 } : {}) });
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
    shots: 6,
  },
  {
    id: 'iphone-6.3',
    w: 402,
    h: 874,
    scale: 3,
    screen: { width: 402, height: 806 },
    inner: 326,
    type: 30,
    shots: 6,
  },
  {
    id: 'ipad-13',
    w: 1032,
    h: 1376,
    scale: 2,
    screen: { width: 834, height: 1043 },
    inner: 860,
    type: 62,
    shots: 6,
  },
];

const browser = await webkit.launch();
async function sceneFor(locale: Locale): Promise<Scene> {
  const [{ content }, messages] = await Promise.all([loadPage(locale), loadMessages(locale)]);
  return { locale, content, messages, event: guideExample('ryokou', locale, content) };
}
const requested = process.argv.slice(2).filter(isLocale);
const targets = requested.length ? requested : locales.map(({ code }) => code);
for (const locale of process.argv.includes('--og-only') ? [] : targets) {
  const scene = await sceneFor(locale);
  await mkdir(`${out}/${locale}`, { recursive: true });
  for (const device of devices) {
    for (const [index, shot] of shots.slice(0, device.shots).entries()) {
      const image = await capture(browser, shot, scene, device.screen, 3);
      const phone = device.w < 600;
      const strip = phone ? 34 : 0;
      const background = index % 2 ? palette.sub : palette.accent;
      await compose(
        browser,
        locale,
        `<div style="width:${device.w}px;height:${device.h}px;background:${background};text-align:center;padding-top:${phone ? 62 : 96}px">
          <h1 style="font-size:${device.type}px;line-height:1.4;font-weight:700;text-wrap:balance;height:${device.type * 2.8}px;padding:0 6%;display:grid;align-content:center"><span>${lines(shot.caption(scene))}</span></h1>
          <div style="width:${device.inner + 16}px;margin:${phone ? 34 : 60}px auto 0;direction:ltr;padding:8px 8px 0;background:${palette.main};border-radius:${phone ? '50px 50px 0 0' : '36px 36px 0 0'}">
            <div style="background:color-mix(in srgb, ${palette.accent} 12%, ${palette.sub});border-radius:${phone ? '42px 42px 0 0' : '28px 28px 0 0'};overflow:hidden">
              ${strip ? `<div style="height:${strip}px;padding-top:10px"><div style="width:84px;height:23px;margin:auto;border-radius:12px;background:${palette.main}"></div></div>` : ''}
              <img src="${image}" style="display:block;width:100%">
            </div>
          </div>
        </div>`,
        { width: device.w, height: device.h },
        device.scale,
        `${out}/${locale}/${device.id}-${shot.name}.jpg`,
      );
    }
  }
}
const icon = `data:image/svg+xml;base64,${(await readFile('public/brand-icon.svg')).toString('base64')}`;
const preview = await capture(
  browser,
  shots.find(({ name }) => name === '5-share')!,
  await sceneFor('ja'),
  { width: 402, height: 640 },
  2,
);
await compose(
  browser,
  'ja',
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
