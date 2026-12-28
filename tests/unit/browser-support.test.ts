import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

test('iOS 16.3 以前の Safari で読み込めない、正規表現の後読みを使わない', () => {
  // 1か所でも含むと構文エラーになり、その画面のプログラム全体が動かない（iOS の最小対応は 15.0）
  const found = readdirSync('src', { recursive: true, encoding: 'utf8' })
    .filter((path) => /\.tsx?$/.test(path))
    .filter((path) => /\(\?<[=!]/.test(readFileSync(join('src', path), 'utf8')));
  assert.deepEqual(found, []);
});
