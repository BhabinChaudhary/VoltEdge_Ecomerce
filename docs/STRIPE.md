# Stripe Payments — VoltEdge

## Environment variables

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Optional — order confirmation emails
RESEND_API_KEY=re_...
EMAIL_FROM=orders@voltedge.com
```

## Local development

1. Install [Stripe CLI](https://stripe.com/docs/stripe-cli)
2. Forward webhooks:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

3. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`
4. Use test card `4242 4242 4242 4242`, any future expiry, any CVC

## Checkout flow

1. **Shipping** — address + email collected in-app
2. **Review** — order lines and totals
3. **Payment** — `POST /api/stripe/checkout-session` creates a pending order (Supabase) and redirects to **Stripe Checkout**
4. **Webhook** — `checkout.session.completed` fulfills order, captures payment, sends email
5. **Success** — `/checkout/success?session_id=…` verifies session and clears cart

## API routes

| Route | Description |
|-------|-------------|
| `POST /api/stripe/checkout-session` | Create Checkout Session |
| `GET /api/stripe/session` | Verify session (success page) |
| `POST /api/stripe/webhook` | Stripe events (signature verified) |
| `GET /api/invoice/[orderNumber]` | HTML invoice / receipt |

## Payment methods

Enable in [Stripe Dashboard → Settings → Payment methods](https://dashboard.stripe.com/settings/payment_methods):

- Cards
- Apple Pay
- Google Pay
- International cards (automatic with Stripe Checkout)

## Test mode

Use `pk_test_` / `sk_test_` keys. No real charges are made.
