import { availableParallelism } from 'node:os';
import { defineConfig } from '@playwright/test';

const externalURL = process.env.PLAYWRIGHT_BASE_URL;
// Playwright の Chromium の代わりに、入っている Chrome を使うとき：PLAYWRIGHT_CHANNEL=chrome
const channel = process.env.PLAYWRIGHT_CHANNEL;
const baseURL = externalURL || 'http://127.0.0.1:3100';
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // GitHub の環境は4コア。手元は、コアが少なくても2つは同時に動かす
  workers: process.env.CI ? 4 : Math.max(2, Math.floor(availableParallelism() / 2)),
  reporter: 'list',
  use: {
    baseURL,
    locale: 'ja-JP',
    // 通信を差し替えるテストの邪魔をしないよう、オフライン用の仕組みは専用のテストでだけ動かす
    serviceWorkers: 'block',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'desktop',
      use: { browserName: 'chromium', channel, viewport: { width: 1440, height: 1100 } },
    },
    {
      name: 'mobile',
      use: {
        browserName: 'chromium',
        channel,
        viewport: { width: 320, height: 800 },
        isMobile: true,
        hasTouch: true,
      },
    },
    {
      name: 'mobile-webkit',
      use: {
        browserName: 'webkit',
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        // Linux の WebKit は、ダイアログが開く動きの最中に、まれにページごと固まる（WAR-016）。
        // 「動きを減らす」設定で動かす。動きのある表示は、Chrome の2つの構成で確かめる
        contextOptions: { reducedMotion: 'reduce' },
      },
    },
  ],
  webServer: externalURL
    ? undefined
    : {
        command: 'pnpm start',
        url: 'http://127.0.0.1:3100',
        reuseExistingServer: !process.env.CI,
      },
});
