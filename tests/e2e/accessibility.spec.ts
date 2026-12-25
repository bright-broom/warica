import { savedEmptyEvent } from './saved-empty-event';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.use({ storageState: savedEmptyEvent });

test('all pages and confirmation expose accessible names and readable text', async ({
  page,
  context,
}, testInfo) => {
  // axe で10か所近い状態を順に検査する。単独では WebKit でも約15秒だが、並列実行では30秒を超えることがある
  test.setTimeout(90_000);
  const scan = async (name: string) => {
    // 直前のクリック位置にポインターが残ると、遅れて開くツールチップのフェード途中を測ってしまう。
    // タッチ操作ではツールチップは開かないので、ポインターを外してから検査する。
    await page.mouse.move(0, 0);
    await expect(page.locator('[data-slot="tooltip-content"]')).toHaveCount(0);
    // 通知は3秒で薄れて消える。途中の半透明の文字を測らないよう、消えてから検査する。
    await expect(page.locator('[data-sonner-toast]')).toHaveCount(0);
    // Inspect the settled UI, rather than sampling toast/dialog fade transitions.
    await page.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            document
              .getAnimations()
              .filter(
                (animation) =>
                  animation.playState === 'running' &&
                  animation.effect?.getTiming().iterations !== Infinity,
              ).length,
        ),
      )
      .toBe(0);
    const report = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    await testInfo.attach(`accessibility-${name}`, {
      body: JSON.stringify(report, null, 2),
      contentType: 'application/json',
    });
    expect
      .soft(
        report.violations.map(({ id, nodes }) => ({
          id,
          nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
        })),
        name,
      )
      .toEqual([]);
  };
  await page.goto('/');
  await expect(page.getByLabel('イベント名', { exact: true })).toBeVisible();
  await scan('members');
  await page.getByLabel('イベント名', { exact: true }).fill('週末の京都旅行');
  for (const name of ['あおい', 'はる', 'りく']) {
    await page.getByLabel('メンバーの名前', { exact: true }).fill(name);
    await page.getByRole('button', { name: '追加', exact: true }).click();
  }
  await scan('members-populated');
  await page.getByRole('link', { name: '支払いを記録する', exact: true }).click();
  await expect(page.getByLabel('金額', { exact: true })).toBeVisible();
  await scan('payments-empty');
  await page.getByLabel('金額', { exact: true }).fill('12800');
  await page.getByLabel('宿泊', { exact: true }).click();
  await scan('payments');
  await page.getByRole('button', { name: 'この支払いを追加する' }).click();
  await expect(page.getByTestId('payment-list')).toBeVisible();
  await scan('payment-history');
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await expect(page.getByTestId('transfer-list')).toBeVisible();
  await scan('result');
  const other = await context.newPage();
  await other.goto('/');
  await other.getByLabel('イベント名', { exact: true }).fill('別タブの更新');
  await expect(
    page.getByRole('button', { name: '最新の保存データを読み込む', exact: true }),
  ).toBeVisible();
  await scan('storage-conflict');
  await page.getByRole('button', { name: '最新の保存データを読み込む', exact: true }).click();
  await expect(page.getByRole('alertdialog')).toBeVisible();
  await scan('conflict-confirmation');
  await page
    .getByRole('alertdialog')
    .getByRole('button', { name: 'キャンセル', exact: true })
    .click();
  await other.close();
  await page.getByRole('button', { name: '支払いをリセット', exact: true }).focus();
  await scan('refresh');
  await page.getByRole('button', { name: '支払いをリセット', exact: true }).click();
  await expect(page.getByRole('alertdialog')).toBeVisible();
  await scan('confirmation');
});
