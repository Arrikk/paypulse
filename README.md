# PayPulse

Node.js + TypeScript + Express backend for SaaS billing, customer onboarding, USD wallets, payout orchestration, support memory and verified webhooks. Cliodot provides identity, commercial, event, ledger and unified API infrastructure.

## Cliodot setup

A dedicated `paypulse` project contains PayPulse Identity, Auth, Commercial, Events, Webhooks and one Surface gateway. The Surface SDK is enabled, linked to PayPulse Identity, and HTTP API-key authentication is enabled. The USD ledger unit is configured with precision 2. A Starter plan exists without a price; set commercial pricing before selling subscriptions.

## Money safety

API amounts are integer minor units (cents). Cliodot Ledger is the balance and immutable transaction source of truth. Wallet debits use holds; capture only after trusted success and release only after trusted failure. No USD payout provider is enabled by default: PalmPay is available in the workspace, but USD payout support must be verified before use.

## Run

1. Install Node.js 20+ and MongoDB.
2. Copy `.env.example` to `.env`.
3. Retrieve PayPulse runtime credentials from the Cliodot portal; never commit them.
4. Run `npm install && npm run dev`.

Health: `GET /health`. API prefix: `/api/v1`.

## API

- `POST /signup` (public onboarding)
- `POST /invoices` (authenticated; creates a local draft invoice)
- `POST /wallets/hold` (authenticated)
- `POST /wallets/holds/:holdId/capture` (authenticated)
- `POST /wallets/holds/:holdId/release` (authenticated)
- `POST /payouts` (authenticated; disabled until a verified USD provider is configured)
- `GET /support/recall?customerId=...&q=...` (authenticated; requires a PayPulse Memory app)
- `POST /webhooks/cliodot` (HMAC signature verified)

## Production gates

Map the named capabilities in `src/integrations/cliodot` into the PayPulse Surface catalog, retrieve runtime keys in the portal, finish customer-to-tenant authorization and idempotency/audit enforcement, provision a PayPulse-scoped Memory app, add a verified webhook domain, and connect a verified USD payout provider. Connector secrets remain in Cliodot and are never committed here.
