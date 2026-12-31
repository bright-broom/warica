import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ARCHIVE_KEY } from '../../src/lib/persistence/event-archive';
import { DRAFT_KEY } from '../../src/lib/persistence/payment-draft';
import { BACKUP_KEY, STORAGE_KEY } from '../../src/lib/persistence/storage';

/*
 * 保存先の名前が変わると、利用者がすでに保存した記録を読めなくなる。
 * ほかのテストは定数を使うので、名前を変えても気づけない。ここだけは値を直に書く。
 */
test('the storage names that hold existing records never change', () => {
  assert.deepEqual(
    { STORAGE_KEY, BACKUP_KEY, ARCHIVE_KEY, DRAFT_KEY },
    {
      STORAGE_KEY: 'warican-app-data-v2',
      BACKUP_KEY: 'warican-backup-v2',
      ARCHIVE_KEY: 'warica-events-v1',
      DRAFT_KEY: 'warica-payment-draft-v1',
    },
  );
});
