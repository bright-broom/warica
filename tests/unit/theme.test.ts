import assert from 'node:assert/strict';
import { test } from 'node:test';
import { danger, palette, themeVariables } from '../../src/design/theme';

const channels = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
const luminance = (hex: string) =>
  channels(hex)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4))
    .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index]!, 0);
const contrast = (a: string, b: string) => {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light! + 0.05) / (dark! + 0.05);
};

test('基本の色は、文字と地の差を保つ', () => {
  for (const [text, ground] of [
    [palette.main, palette.sub],
    [palette.main, palette.accent],
    [danger.base, danger.soft],
    [palette.sub, danger.base],
  ] as const)
    assert.ok(contrast(text, ground) >= 4.5, `${text} / ${ground}`);
});

test('メンバーの色の上の頭文字は、7:1 以上で読める', () => {
  const members = Object.entries(themeVariables).filter(([key]) => key.startsWith('--member-'));
  assert.equal(members.length, 8);
  for (const [key, color] of members) assert.ok(contrast(palette.main, String(color)) >= 7, key);
});
