import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  ARCHIVE_KEY,
  MAX_ARCHIVED_EVENTS,
  nextEvent,
  parseArchive,
  readArchive,
  toArchivedEvent,
  toEntry,
  worthKeeping,
  writeArchive,
} from '../../src/lib/persistence/event-archive';
import { emptyState, initialState } from '../../src/lib/domain/types';
import { guides } from '../../src/content/guides';

const memory = (failing = false) => {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (failing) throw new Error('quota');
      data.set(key, value);
    },
  };
};

test('events survive a save and keep their order and full content', () => {
  const storage = memory();
  const entries = guides.map((guide) => toEntry(guide.example));
  assert.ok(writeArchive(entries, storage).ok);
  const result = readArchive(storage);
  assert.ok(result.ok);
  assert.deepEqual(
    result.data.map((entry) => toArchivedEvent(entry).state),
    guides.map((guide) => guide.example),
  );
});

test('one damaged event is reported without losing the others', () => {
  const good = toEntry(guides[0].example);
  const result = parseArchive(
    JSON.stringify({ version: 1, events: [{ ...good, id: 'x', raw: good.raw + '!' }, good] }),
  );
  assert.ok(result.ok);
  assert.equal(toArchivedEvent(result.data[0]).state, null);
  assert.ok(toArchivedEvent(result.data[1]).state);
});

test('an unknown list format, a full list and a failed write are errors', () => {
  for (const raw of [
    '',
    '{',
    'null',
    '[]',
    '{"version":2,"events":[]}',
    '{"version":1,"events":[1]}',
  ])
    assert.equal(parseArchive(raw).ok, false);
  const entry = toEntry(guides[0].example);
  const many = Array.from({ length: MAX_ARCHIVED_EVENTS + 1 }, (_, i) => ({
    ...entry,
    id: `${i}`,
  }));
  const storage = memory();
  assert.equal(writeArchive(many, storage).ok, false);
  assert.equal(storage.getItem(ARCHIVE_KEY), null);
  assert.equal(writeArchive([entry], memory(true)).ok, false);
});

test('only events with something to lose are kept', () => {
  const event = guides[0].example;
  const archived = [toArchivedEvent(toEntry(event))];
  assert.equal(worthKeeping(event, []), true);
  assert.equal(worthKeeping(initialState(), []), false);
  assert.equal(worthKeeping(emptyState(), []), false);
  const next = nextEvent(event, true);
  assert.deepEqual(next.members, event.members);
  assert.equal(next.payments.length, 0);
  assert.equal(worthKeeping(next, archived), false);
  assert.equal(worthKeeping({ ...next, eventName: '次の旅行' }, archived), true);
  assert.equal(
    worthKeeping({ ...next, members: [...next.members, { id: 'new', name: 'そら' }] }, archived),
    true,
  );
  assert.deepEqual(nextEvent(event, false).members, []);
});
