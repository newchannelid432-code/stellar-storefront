# Stellar Storefront

Non-custodial e-commerce that settles on the Stellar network. A merchant lists
products, buyers pay the merchant's own Stellar wallet in XLM or USDC, and
payment is verified against the public ledger. The store never holds funds,
never connects a wallet and never asks for a secret key.

**Live demo:** https://stellar-storefront-bbstar.vercel.app/ *(updated on deploy)*

## How it works

1. Merchant enters their public `G...` address and lists products.
2. Buyer adds products to the cart and checks out.
3. Checkout creates an order with a unique memo and a SEP-7 payment link + QR
   code (`web+stellar:pay?...`) any Stellar wallet can open.
4. Buyer pays the merchant directly on Stellar.
5. The transaction hash is verified via Horizon: destination, amount, memo
   and success must all match before the order is marked paid.
6. Merchant dashboard shows orders, paid revenue and CSV export for accounting.

## Why

Card payments exclude many sellers worldwide and charge percentage fees.
Stellar settles in ~5 seconds for a fraction of a cent, in XLM or USDC, to a
wallet the merchant controls. Storefront makes that usable for non-technical
sellers: no backend, no custody, no seed phrases.

## Develop

Static site, no build step. Open `index.html` or serve the folder.
Tests: `node --test` (cart maths, SEP-7 URIs, settlement matching, CSV).

## Safety rules

- Read-only verification via Horizon; signing always happens in the buyer's wallet.
- Never add wallet connection, secret-key handling or custody to this project.
- Demo data lives in the browser (localStorage); a production deployment needs
  a backend for shared catalogues and order state (see roadmap issues).

MIT licensed. Built by Bbstar Labs.
