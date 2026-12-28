import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cartTotals, orderMemo, sep7PayUri, findSettlement, ordersToCsv, explorerAccountUrl, explorerTxUrl, explorerAssetUrl } from '../src/shop.js';
const DEST = 'G' + 'A'.repeat(55);
test('cart totals', () => {
  const t = cartTotals([{name:'A',price:2.5,qty:2},{name:'B',price:1,qty:3}]);
  assert.equal(t.total, 8); assert.equal(t.count, 5);
});
test('memo fits 28 bytes', () => assert.ok(orderMemo('X'.repeat(40)).length <= 28));
test('sep7 uri carries destination amount memo', () => {
  const u = sep7PayUri({destination:DEST, amount:8, memo:'ORDER-1'});
  assert.ok(u.startsWith('web+stellar:pay?')); assert.ok(u.includes('memo=ORDER-1'));
});
test('settlement match requires destination memo amount', () => {
  const pays=[{to:DEST,transaction_memo:'ORDER-1',amount:'8'}];
  assert.ok(findSettlement(pays,{destination:DEST,memo:'ORDER-1',amount:8}));
  assert.equal(findSettlement(pays,{destination:DEST,memo:'ORDER-2',amount:8}),null);
});
test('csv export', () => assert.ok(ordersToCsv([{id:'1',total:8}]).startsWith('order_id,')));
test('explorer urls are network-aware', () => {
  assert.equal(explorerAccountUrl(DEST, 'public'), `https://stellar.expert/explorer/public/account/${DEST}`);
  assert.equal(explorerAccountUrl(DEST, 'testnet'), `https://stellar.expert/explorer/testnet/account/${DEST}`);
  assert.equal(explorerTxUrl('abc123', 'testnet'), 'https://stellar.expert/explorer/testnet/tx/abc123');
  assert.equal(explorerAssetUrl('USDC', DEST, 'public'), `https://stellar.expert/explorer/public/asset/USDC-${DEST}`);
  assert.equal(explorerAssetUrl('XLM', '', 'testnet'), 'https://stellar.expert/explorer/testnet/asset/XLM');
});
