/*
 * App Store のスクリーンショットと Web の OGP 画像を、実際の画面から作る。
 *   pnpm build && pnpm start（別のターミナル）
 *   pnpm images:store          … 全言語
 *   pnpm images:store ja en    … 言語を選ぶ
 *   pnpm images:store --og-only … OGP だけ
 *   pnpm images:store ja --page=nomikai … 目的別のストアページ用（artifacts/store/ja-nomikai/）
 * ストア用は artifacts/store/<言語>/（Git 管理外）、OGP は public/og.png に出す。
 * 見出しと画面の文は、すべて src/i18n の訳を使う。
 * iOS と同じ書体になるよう、ストア用は macOS で実行する。ほかの環境で並びだけを見るときは STORE_BROWSER=chrome を付ける。
 * 検索結果では、縦の画像が左から3枚まで見える。伝えたいことを前の3枚に置く。
 */
import { mkdir, readFile } from 'node:fs/promises';
import { chromium, webkit, type Browser, type Page } from '@playwright/test';
import { guideExample, type GuideSlug } from '../src/content/guides';
import { palette } from '../src/design/theme';
import { quickEntryMessages } from '../src/i18n/quick-entry';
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
  /** 「ひとことで入力」に書く例 */
  quickText: string;
};
type Shot = {
  name: string;
  caption: (scene: Scene) => string;
  open: (page: Page, scene: Scene) => Promise<void>;
  web?: boolean;
  /** この画面がある言語。ないときはすべて */
  only?: readonly Locale[];
  /** ほかの画面に差し替える言語 */
  except?: readonly Locale[];
  /** 支払いを記録する前のイベントとして開く */
  empty?: boolean;
  /** 共有しているイベントとして開く。サーバーの代わりに、同じ内容を暗号化して返す */
  room?: boolean;
};
/** 日本語は、検索する人の困りごとに合わせて見出しを書く。ほかの言語は content の訳を使う */
const headings: Partial<Record<Locale, Record<string, string>>> = {
  ja: {
    quick: 'ひとこと書けば、\nまとめて入力',
    foreign: '海外の支払いも、\nレートを入れて割り勘',
    split: '飲まない人は外す、\n多めの人は比率で',
    share: '結果はリンクで、\n全員に一度で送る',
  },
};
/** 目的別のストアページ。例のイベント、画像の並び、見出しを、その目的に合わせる（日本語のみ） */
const purposes: Record<
  string,
  {
    slug: GuideSlug;
    eventName: string;
    people: string[];
    quickText: string;
    headings: Record<string, string>;
  }
> = {
  nomikai: {
    slug: 'nomikai',
    eventName: '飲み会',
    people: ['部長', 'さき', 'けん', 'みお'],
    quickText: '1次会21000部長\n2次会9200けん さき以外',
    headings: {
      split: '多めに払う人がいる\n飲み会の割り勘に',
      share: '誰がいくら払うか、\nリンクで一度に送る',
      together: 'QRコードで招待、\nみんなで記録',
      quick: '一次会も二次会も、\n書くだけでまとめて入力',
      result: '最後に送る金額まで、\n自動で計算',
    },
  },
};
const purposeName = process.argv.find((value) => value.startsWith('--page='))?.slice(7);
const purpose = purposeName ? purposes[purposeName] : undefined;
if (purposeName && !purpose) throw new Error(`Unknown page: ${purposeName}`);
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
    name: 'result',
    caption: ({ content }) => content.about.heading,
    open: async (page, scene) => {
      await page.goto(at(scene, '/result'));
      const list = page.getByTestId('transfer-list');
      await list.waitFor();
      await list.evaluate((element) => {
        const main = document.querySelector('#main');
        if (main)
          main.scrollTop +=
            element.getBoundingClientRect().top - main.getBoundingClientRect().top - 12;
      });
    },
  },
  {
    name: 'quick',
    caption: ({ locale }) => quickEntryMessages[locale]!.title,
    only: ['ja'],
    empty: true,
    open: async (page, scene) => {
      const labels = quickEntryMessages[scene.locale]!;
      await page.goto(at(scene, '/payments'));
      const field = page.getByLabel(labels.label);
      await field.fill(scene.quickText);
      await field.blur();
      await page.getByTestId('quick-entry-preview').waitFor();
      await field.evaluate((element) => {
        const main = document.querySelector('#main');
        const panel = element.closest('[data-slot="card"]') ?? element;
        if (main)
          main.scrollTop +=
            panel.getBoundingClientRect().top - main.getBoundingClientRect().top - 16;
      });
    },
  },
  {
    name: 'together',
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
    name: 'payments',
    caption: ({ content }) => content.about.steps.payments,
    except: ['ja'],
    open: async (page, scene) => {
      await fillExpense(page, scene);
    },
  },
  {
    name: 'foreign',
    caption: ({ content }) => content.about.features.abroad.title,
    only: ['ja'],
    empty: true,
    open: async (page, scene) => {
      const { payments: labels, members } = scene.messages;
      await page.goto(at(scene, '/payments'));
      await page.getByLabel(labels.memo).fill('ランチ');
      await page.getByLabel(members.currency).selectOption('USD');
      const amount = page.getByLabel(labels.amount, { exact: true });
      await amount.fill('64');
      const rate = page.locator('#rate');
      await rate.fill('155');
      await rate.blur();
      await amount.evaluate((element) => {
        const main = document.querySelector('#main');
        const panel = element.closest('[data-slot="card"]') ?? element;
        if (main)
          main.scrollTop +=
            panel.getBoundingClientRect().top - main.getBoundingClientRect().top - 16;
      });
    },
  },
  {
    name: 'split',
    caption: ({ content }) => content.about.features.fair.title,
    open: async (page, scene) => {
      const { payments: labels } = scene.messages;
      await fillExpense(page, scene);
      const trigger = page.getByRole('button', { name: new RegExp(`^${labels.participants}`) });
      await trigger.click();
      await page
        .getByRole('checkbox', { name: scene.event.members[3].name, exact: true })
        .uncheck();
      await page.getByRole('radio', { name: labels.splitRatio }).click();
      const ratio = page.getByLabel(labels.ratioOf.replace('{name}', scene.event.members[0].name));
      await ratio.fill('2');
      await ratio.blur();
      await trigger.evaluate((element) => {
        const main = document.querySelector('#main');
        if (main)
          main.scrollTop +=
            element.getBoundingClientRect().top - main.getBoundingClientRect().top - 12;
      });
    },
  },
  {
    name: 'share',
    caption: ({ content }) => content.about.steps.send,
    web: true,
    open: async (page, scene) => {
      await page.goto(`${at(scene, '/share')}#${encodeSharedResult(toSharedResult(scene.event))}`);
      await page.getByTestId('shared-transfers').waitFor();
    },
  },
  {
    name: 'members',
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
    // 見本の共有の応答を、公開先のサーバーの代わりに返すため
    bypassCSP: true,
  });
  // 見本の合言葉。画像の QR コードを読んでも、実在するイベントは開かない
  const base = shot.empty ? { ...scene.event, payments: [] } : scene.event;
  const event = shot.room ? { ...base, room: SAMPLE_SECRET } : base;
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
  text.includes('\n')
    ? text.split('\n').join('<br>')
    : /[、，]/.test(text)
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
    screen: { width: 402, height: 812 },
    inner: 358,
    type: 33,
  },
  {
    id: 'iphone-6.3',
    w: 402,
    h: 874,
    scale: 3,
    screen: { width: 402, height: 806 },
    inner: 326,
    type: 30,
  },
  {
    id: 'ipad-13',
    w: 1032,
    h: 1376,
    scale: 2,
    screen: { width: 834, height: 1043 },
    inner: 860,
    type: 62,
  },
];

const browser = await (process.env.STORE_BROWSER === 'chrome'
  ? chromium.launch({ channel: 'chrome' })
  : webkit.launch());
async function sceneFor(locale: Locale): Promise<Scene> {
  const [{ content }, messages] = await Promise.all([loadPage(locale), loadMessages(locale)]);
  const example = guideExample(purpose?.slug ?? 'ryokou', locale, content);
  return {
    locale,
    content,
    messages,
    event: purpose
      ? {
          ...example,
          eventName: purpose.eventName,
          members: example.members.map((member, i) => ({ ...member, name: purpose.people[i] })),
        }
      : example,
    quickText: purpose?.quickText ?? '宿48000あおい、タクシー3200はる ゆい以外',
  };
}
const requested = process.argv.slice(2).filter(isLocale);
const targets = purpose
  ? (['ja'] as const)
  : requested.length
    ? requested
    : locales.map(({ code }) => code);
for (const locale of process.argv.includes('--og-only') ? [] : targets) {
  const scene = await sceneFor(locale);
  const directory = `${out}/${locale}${purposeName ? `-${purposeName}` : ''}`;
  await mkdir(directory, { recursive: true });
  const shown = purpose
    ? Object.keys(purpose.headings).map((name) => shots.find((shot) => shot.name === name)!)
    : shots.filter(
        ({ only, except }) => (!only || only.includes(locale)) && !except?.includes(locale),
      );
  for (const device of devices) {
    for (const [index, shot] of shown.entries()) {
      const image = await capture(browser, shot, scene, device.screen, 3);
      const phone = device.w < 600;
      const strip = phone ? 34 : 0;
      const background = index % 2 ? palette.sub : palette.accent;
      await compose(
        browser,
        locale,
        `<div style="width:${device.w}px;height:${device.h}px;background:${background};text-align:center;padding-top:${phone ? 62 : 96}px">
          <h1 style="font-size:${device.type}px;line-height:1.4;font-weight:700;text-wrap:balance;height:${device.type * 2.8}px;padding:0 6%;display:grid;align-content:center"><span>${lines((purpose?.headings ?? headings[locale])?.[shot.name] ?? shot.caption(scene))}</span></h1>
          <div style="width:${device.inner + 16}px;margin:${phone ? 34 : 60}px auto 0;direction:ltr;padding:8px 8px 0;background:${palette.main};border-radius:${phone ? '50px 50px 0 0' : '36px 36px 0 0'}">
            <div style="background:color-mix(in srgb, ${palette.accent} 12%, ${palette.sub});border-radius:${phone ? '42px 42px 0 0' : '28px 28px 0 0'};overflow:hidden">
              ${strip ? `<div style="height:${strip}px;padding-top:10px"><div style="width:84px;height:23px;margin:auto;border-radius:12px;background:${palette.main}"></div></div>` : ''}
              <img src="${image}" style="display:block;width:100%">
            </div>
          </div>
        </div>`,
        { width: device.w, height: device.h },
        device.scale,
        `${directory}/${device.id}-${index + 1}-${shot.name}.jpg`,
      );
    }
  }
}
if (purpose) {
  await browser.close();
  process.exit();
}
const icon = `data:image/svg+xml;base64,${(await readFile('public/brand-icon.svg')).toString('base64')}`;
const preview = await capture(
  browser,
  shots.find(({ name }) => name === 'share')!,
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
