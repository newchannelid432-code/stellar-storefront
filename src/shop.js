/** Pure helpers for a non-custodial Stellar storefront. No keys, no signing. */
export function cartTotals(items = []) {
  const lines = items.map(i => ({ ...i, lineTotal: round7(i.price * i.qty) }));
  return { lines, total: round7(lines.reduce((s, l) => s + l.lineTotal, 0)),
           count: items.reduce((s, i) => s + i.qty, 0) };
}
export function round7(n) { return Math.round(n * 1e7) / 1e7; }
/** Short unique order memo (Stellar text memo max 28 bytes). */
export function orderMemo(id) { return ('ORDER-' + id).slice(0, 28); }
/** SEP-7 payment URI a Stellar wallet can open. */
export function sep7PayUri({ destination, amount, memo, assetCode, assetIssuer }) {
  const p = new URLSearchParams({ destination, amount: String(amount), memo, memo_type: 'MEMO_TEXT' });
  if (assetCode && assetCode !== 'XLM') { p.set('asset_code', assetCode); p.set('asset_issuer', assetIssuer); }
  return 'web+stellar:pay?' + p.toString();
}
export function looksLikeAccountAddress(a) { return typeof a === 'string' && /^G[A-Z2-7]{55}$/.test(a); }
/** Find a payment operation that settles an order: right destination, memo and >= amount. */
export function findSettlement(payments = [], { destination, memo, amount }) {
  return payments.find(p =>
    (p.to === destination) &&
    p.transaction_memo === memo &&
    parseFloat(p.amount || '0') >= amount - 1e-7) || null;
}
export function ordersToCsv(orders = []) {
  const esc = v => `"${String(v ?? '').replaceAll('"', '""')}"`;
  const rows = orders.map(o => [o.id, o.createdAt, o.total, o.asset, o.memo, o.status, o.txHash || '']
    .map(esc).join(','));
  return ['order_id,created_at,total,asset,memo,status,tx_hash', ...rows].join('\n');
}

function explorerBase(network = 'public') {
  return `https://stellar.expert/explorer/${network === 'testnet' ? 'testnet' : 'public'}`;
}

export function explorerAccountUrl(address, network = 'public') {
  return `${explorerBase(network)}/account/${encodeURIComponent(address)}`;
}

export function explorerTxUrl(txHash, network = 'public') {
  return `${explorerBase(network)}/tx/${encodeURIComponent(txHash)}`;
}

export function explorerAssetUrl(assetCode, assetIssuer, network = 'public') {
  if (!assetCode || assetCode === 'XLM' || !assetIssuer) {
    return `${explorerBase(network)}/asset/XLM`;
  }
  return `${explorerBase(network)}/asset/${encodeURIComponent(assetCode)}-${encodeURIComponent(assetIssuer)}`;
}
