# Gas Station Service (Open Wallet) - README

## Overview
A NestJS service that monitors wallets and airdrops native tokens to NFT holders when their balance falls below configurable thresholds. Supports multiple EVM chains and Moralis Streams.

## Quickstart (dev)
1. Clone the repo.
2. Copy `.env.example` to `.env` and populate:
   - HOT_WALLET_PRIVATE_KEY or HOT_WALLET_SECRET_ARN (AWS Secrets Manager ARN)
   - MORALIS_API_KEY
   - MORALIS_WEBHOOK_SECRET
   - OPENWALLET_ORIGINS_ADDRESS
   - Add RPC endpoints in `chains` config (BASE_RPC_URL / ETHEREUM_RPC_URL / POLYGON_RPC_URL)
3. Install deps:
```bash
npm install
```
4. Run in dev:
```bash
npm run start:dev
```
5. build & run:
```bash
npm start
```

## Admin API
- `GET /api/admin/wallets` — list monitored wallets
- `POST /api/admin/wallets` — add wallet `{ wallet, chain, thresholdUsd }`
- `DELETE /api/admin/wallets/:id` — remove wallet

## Webhook (Moralis Streams)
- Endpoint: `POST /api/webhook/moralis`
- Configure Moralis Stream to point to `https://<your-host>/api/webhook/moralis` and set secret equal to `MORALIS_WEBHOOK_SECRET`.
- Use `ngrok` for local testing.

## Configuration
Config factory is at `src/config/configuration.ts` (uses `ConfigType<typeof configuration>`). Add a chain by adding an entry into the `chains` record:
```ts
chains: {
mychain: {
 rpc: 'https://...',
 chainId: 123,
 thresholdUsd: 5,
 airdropAmountUsd: 0.1,
 symbol: 'MYT',
 coingeckoId: 'my-token-coingecko-id',
}
}
