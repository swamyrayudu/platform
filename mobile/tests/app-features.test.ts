import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseFeatures } from '../utils/app-features';

test('payments stay hidden unless the server explicitly switches them on', () => {
  assert.deepEqual(parseFeatures(null), {payments: false}, 'never heard from the server');
  assert.deepEqual(parseFeatures({}), {payments: false});
  assert.deepEqual(parseFeatures({payments: 'true'}), {payments: false}, 'only a real true counts');
  assert.deepEqual(parseFeatures({payments: false}), {payments: false});
  assert.deepEqual(parseFeatures({payments: true}), {payments: true});
});
