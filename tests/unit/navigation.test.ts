import assert from 'node:assert/strict';
import { test } from 'node:test';
import { navigation, normalizePath } from '../../src/config/navigation';
import { emptyState } from '../../src/lib/domain/types';

test('every step is recognised with the trailing slash used by the iOS build', () => {
  for (const { href } of navigation(emptyState())) {
    assert.equal(normalizePath(href), href);
    assert.equal(normalizePath(href === '/' ? '/' : `${href}/`), href);
  }
});
