# Adicionando features ao Ignite Shop

Manage an apparel cart and create Stripe Checkout sessions server-side.

## Run locally

With Node 24 run `npm install`, then `npm run dev` and open http://localhost:3000. Run `npm run build` for a production bundle.

Local shirt catalog. Only test keys are accepted. Set STRIPE_SECRET_KEY in .env.local and optionally STORE_URL. The cart is in memory. No order fulfillment or webhook is configured.

## Project structure

The basket domain enforces quantity bounds and computes totals. The API validates submitted counts and passes them to a server-only Stripe adapter.

## Verification

Run `npm run build`.
