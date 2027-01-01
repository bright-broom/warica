import assert from 'node:assert/strict';
import { test } from 'node:test';
import { networkOf } from '../../worker/network';

test('addresses of one IPv6 line share one limit, and other lines do not', () => {
  const line = networkOf('2001:db8:12:34::1');
  for (const same of [
    '2001:db8:12:34:ffff:1:2:3',
    '2001:0DB8:0012:0034::abcd',
    '2001:db8:12:34:0:0:0:9',
  ])
    assert.equal(networkOf(same), line);
  for (const other of ['2001:db8:12:35::1', '2001:db8::34:0:0:1', '2001:db8:12::1'])
    assert.notEqual(networkOf(other), line);
  assert.equal(networkOf('::1'), '0:0:0:0');
  assert.equal(networkOf('2001:db8::'), '2001:db8:0:0');
});

test('IPv4 addresses are counted one by one', () => {
  assert.equal(networkOf('203.0.113.5'), '203.0.113.5');
  assert.equal(networkOf(null), 'unknown');
});
