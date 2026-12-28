import assert from 'node:assert/strict';
import test from 'node:test';
import {
  currentSettlements,
  findPayPayUrl,
  payPayUrlFor,
  retainPayPayLinks,
  retainPayPayReceivers,
  validatePayPayUrl,
} from '../../src/lib/domain/paypay';
import { emptyState, type WarikanState } from '../../src/lib/domain/types';
import { settlementText } from '../../src/lib/share-text';
import { japanese } from '../fixtures';
import { parseState, serializeState } from '../../src/lib/persistence/storage';

const state: WarikanState = {
  ...emptyState(),
  eventName: '旅行',
  members: [
    { id: 'a', name: 'A' },
    { id: 'b', name: 'B' },
  ],
  payments: [
    {
      id: 'p',
      payerId: 'a',
      amount: 3000,
      memo: '',
      participantIds: ['a', 'b'],
      createdAt: new Date().toISOString(),
    },
  ],
};
const link = {
  ...currentSettlements(state)[0],
  url: 'https://qr.paypay.ne.jp/warica-test-request?token=fixture-only',
};

test('PayPay URL validation preserves opaque data and rejects unrelated or unsafe destinations', () => {
  assert.deepEqual(validatePayPayUrl(` ${link.url} `), { ok: true, data: link.url });
  for (const url of [
    'https://paypay.ne.jp.evil.example/request',
    'https://evil-paypay.ne.jp/request',
    'javascript:alert(1)',
    '//qr.paypay.ne.jp/request',
    'http://qr.paypay.ne.jp/request',
    'https://user:pass@qr.paypay.ne.jp/request',
    'https://qr.paypay.ne.jp:8080/request',
    'https://qr.paypay.ne.jp',
    'https://qr.paypay.ne.jp/req\nuest',
    'https://qr.paypay.ne.jp\\@evil.example/request',
    'https://qr.paypay.ne.jp/' + 'a'.repeat(2048),
  ])
    assert.equal(validatePayPayUrl(url).ok, false, url);
});
test('links bind to sender, recipient, names and amount and do not revive after invalidation', () => {
  const linked = { ...state, paypayLinks: [link] };
  assert.deepEqual(retainPayPayLinks(linked), [link]);
  const changed = { ...linked, payments: [{ ...state.payments[0], amount: 4000 }] };
  const pruned = { ...changed, paypayLinks: retainPayPayLinks(changed) };
  assert.deepEqual(pruned.paypayLinks, []);
  assert.deepEqual(retainPayPayLinks({ ...pruned, payments: state.payments }), []);
  assert.deepEqual(
    retainPayPayLinks({ ...linked, members: [{ id: 'a', name: '別人' }, state.members[1]] }),
    [],
  );
  assert.deepEqual(
    retainPayPayLinks({ ...linked, payments: [{ ...state.payments[0], payerId: 'b' }] }),
    [],
  );
  assert.deepEqual(
    retainPayPayLinks({ ...linked, payments: [{ ...state.payments[0], needsReview: true }] }),
    [],
  );
});
test('saved links roundtrip with the ledger and old v3 data still loads', () => {
  const linked = { ...state, paypayLinks: [link] };
  const restored = parseState(serializeState(linked));
  assert.ok(restored.ok);
  assert.deepEqual(restored.data, linked);
  assert.equal(JSON.parse(serializeState(linked)).metadata.version, '3.1.0');
  const old = JSON.parse(serializeState(state));
  old.metadata.version = '3.0.0';
  const previous = parseState(JSON.stringify(old));
  assert.ok(previous.ok);
  assert.deepEqual(previous.data, state);
});
test('a valid checksum cannot import malicious, duplicated or mismatched payment links', () => {
  for (const paypayLinks of [
    [{ ...link, url: 'https://evil.example/request' }],
    [link, link],
    [{ ...link, amount: 1499 }],
    [{ ...link, toId: 'unknown' }],
    [null],
  ]) {
    const raw = serializeState({ ...state, paypayLinks } as WarikanState);
    assert.equal(parseState(raw).ok, false);
  }
});

const receiver = { memberId: 'a', url: 'https://qr.paypay.ne.jp/p2p01_fixture' };

test('a copied message is enough: the PayPay link is picked out of the text', () => {
  for (const text of [
    receiver.url,
    `  ${receiver.url}\n`,
    `PayPayで受け取ります\n${receiver.url}\nよろしく`,
    `リンク（${receiver.url}）です`,
    `https://example.com/a ${receiver.url}`,
  ])
    assert.deepEqual(findPayPayUrl(text), { ok: true, data: receiver.url }, text);
  for (const text of ['', 'PayPayで送って', 'https://example.com/pay', 'http://qr.paypay.ne.jp/a'])
    assert.equal(findPayPayUrl(text).ok, false, text);
});

test('one receiving link serves every transfer to that person and survives amount changes', () => {
  const three: WarikanState = {
    ...state,
    members: [...state.members, { id: 'c', name: 'C' }],
    payments: [{ ...state.payments[0], amount: 9000, participantIds: ['a', 'b', 'c'] }],
    paypayReceivers: [receiver],
  };
  const transfers = currentSettlements(three);
  assert.equal(transfers.length, 2);
  for (const transfer of transfers) assert.equal(payPayUrlFor(three, transfer), receiver.url);
  const changed = { ...three, payments: [{ ...three.payments[0], amount: 12000 }] };
  assert.deepEqual(retainPayPayReceivers(changed), [receiver]);
  assert.equal(payPayUrlFor(changed, currentSettlements(changed)[0]), receiver.url);
  // 以前の版で送金ごとに登録したリンクは、その送金では優先する
  const own = { ...transfers[0], url: 'https://qr.paypay.ne.jp/own' };
  assert.equal(payPayUrlFor({ ...three, paypayLinks: [own] }, transfers[0]), own.url);
  // いなくなった人と、円以外のイベントには残さない
  assert.deepEqual(retainPayPayReceivers({ ...three, members: [state.members[1]] }), []);
  assert.deepEqual(retainPayPayReceivers({ ...three, currency: 'USD' }), []);
});

test('receiving links roundtrip, and unsafe or unknown ones are rejected', () => {
  const linked = { ...state, paypayReceivers: [receiver] };
  const restored = parseState(serializeState(linked));
  assert.ok(restored.ok);
  assert.deepEqual(restored.data, linked);
  for (const paypayReceivers of [
    [{ ...receiver, url: 'https://evil.example/a' }],
    [receiver, receiver],
    [{ ...receiver, memberId: 'unknown' }],
    [null],
    'x',
  ])
    assert.equal(
      parseState(serializeState({ ...state, paypayReceivers } as unknown as WarikanState)).ok,
      false,
    );
});

test('the shared text carries each receiving link once, only while money is owed', () => {
  const text = settlementText({ ...state, paypayReceivers: [receiver] }, japanese);
  assert.match(text, /B → A：¥1,500\n\nPayPay → A\nhttps:\/\/qr\.paypay\.ne\.jp\/p2p01_fixture\n/);
  assert.equal(text.split(receiver.url).length, 2);
  assert.ok(!settlementText(state, japanese).includes('PayPay'));
  const other = { memberId: 'b', url: 'https://qr.paypay.ne.jp/b' };
  assert.ok(!settlementText({ ...state, paypayReceivers: [other] }, japanese).includes(other.url));
});
