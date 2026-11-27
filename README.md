# PayPulse

Node.js + TypeScript + Express backend for SaaS billing, customer onboarding, USD wallets, payout orchestration, support memory and verified webhooks. Cliodot provides identity, commercial, event, ledger and unified API infrastructure.

## Cliodot resources

A dedicated `paypulse` project contains PayPulse Identity, Auth, Commercial, Events, Webhooks and one Surface gateway. USD ledger unit is configured with precision 2. The Surface SDK is enabled, Identity is linked, and API-key authentication is enabled for HTTP access.

## Money safety

API amounts are integer minor units (cents). Cliodot Ledger is the balance and immutable transaction source of truth. Wallet debits use holds; capture only after trusted success and release only after trusted failure. No USD payout provider is enabled by default: PalmPay is available in the workspace, but USD payout support must be verified before use.

## Run

1. Install Node.js 20+ and MongoDB.
2. Copy `.env.example` to `.env`.
3. Retrieve PayPulse runtime credentials from the Cliodot portal; never commit them.
4. Run `npm install && npm run dev`.

Health: `GET /health`. API prefix: `/api/v1`.

## API

- `POST /signup`
- `POST /invoices`
- `POST /wallets/hold`
- `POST /wallets/holds/:holdId/capture`
- `POST /wallets/holds/:holdId/release`
- `POST /payouts`
- `GET /support/recall?customerId=...&q=...`
- `POST /webhooks/cliodot`

## Production gates

Map the named capabilities in `src/integrations/cliodot` into the PayPulse Surface catalog, retrieve runtime keys in the portal, configure customer authentication and tenant authorization, add idempotency and audit enforcement, add a verified webhook domain, and connect a verified USD payout provider. Connector secrets remain in Cliodot and are never committed here.
