# Billing service

One deployment licenses all fourteen plugins. It implements exactly the API the vendored
`license-client.js` speaks, plus the Stripe webhook that turns a completed checkout into a
licence key.

No npm dependencies — `node services/billing/server.js` is the whole deployment. State is a
single JSON file (atomic writes, `0600`); the `Store` class in `lib/store.js` is the seam to
swap in a real database later.

## Endpoints

| Route | Purpose |
| --- | --- |
| `GET /v1/entitlement?plugin_id&device_id` | Entitlement check (Bearer licence key). Registers the device against a seat. |
| `POST /v1/usage` | Metered usage, idempotent per `idempotency_key` **per meter**. Requires an active licence. |
| `POST /v1/license/activate` | Bind a key to a device. `device_id` is required — an activation names the seat it binds. |
| `POST /v1/checkout` | Create a Stripe Checkout session for a paid plan. |
| `GET /v1/catalog` | The whole storefront in one response: every plugin with its public plans. |
| `GET /v1/catalog/:plugin_id` | Plans, prices, features, limits, seats. |
| `POST /v1/portal` | Stripe billing portal session for a paid licence. |
| `POST /v1/stripe/webhook` | Signature-verified; issues keys on `checkout.session.completed`, tracks subscription updates and cancellations. |
| `GET /success?session_id=` | Post-checkout page that shows the licence key once. |
| `GET /health` | Liveness. |

### `available`

A plan reports `available: true` only when both halves hold: the catalog marks it
as one we intend to sell, **and** its `STRIPE_PRICE_*` env var is actually set.
`POST /v1/checkout` answers `503 plan_not_configured` when the price id is
missing, so a plan that advertises a Buy button it cannot honour is a lie the
storefront and each plugin's own `list_plans` would repeat. Set the price ids and
the flag follows; there is nothing else to flip.

Seats are enforced for every caller, including one that sends no `device_id`: an
unidentified caller cannot be shown to occupy a seat that is already taken, so on
a full licence it is refused with `seat_limit_reached`.

## Plans

Every plugin sells the same plan shape — `pro` (2 seats) and `team` (10 seats),
each gating the features its MCP server checks — priced per plugin on the value the
tool returns, not a flat tier. Each also has a yearly twin (`pro_yearly`,
`team_yearly`) at ten times the monthly price, i.e. two months free; Trail Split's
yearly tier is the exception, priced at $15/$45 a year outright. Monthly prices
from `catalog.js`:

| Plugin | Pro | Team |
| --- | --- | --- |
| Customer Sales Support | $199/mo | $499/mo |
| Podcast & Video Studio | $29/mo | $249/mo |
| Predictive Resource Allocation | $49/mo | $199/mo |
| Emotional Resonance Analyzer | $39/mo | $149/mo |
| Generative Digital Twin | $29/mo | $99/mo |
| Code-to-Visual Interpreter | $19/mo | $99/mo |
| Ghost Post Preview (Sales and Outreach) | $19/mo | $89/mo |
| Diagnose by Sound | $12/mo | $59/mo |
| Neural-Link Intention Layer | $15/mo | $59/mo |
| Haptic Feedback Mapper | $12/mo | $49/mo |
| 5-Minute Fluency | $10/mo | $30/mo |
| Professor Mind-Reader | $9/mo | $25/mo |
| Mental-Health Chatbot | $9/mo | $250/mo |
| Trail Split | $5/mo | $15/mo |

Env keys follow the plugin codes: `STRIPE_PRICE_<CODE>_PRO` / `_TEAM` (and
`_PRO_YEAR` / `_TEAM_YEAR` for the yearly twins) for DBS, GPP, PMR, FMF, TSP, PVS,
CSS, HFM, MHC, NLI, GDT, ERA, CVI and PRA.

**The pro/team split is seats, deliberately.** Both plans of every plugin carry
identical `features` and `limits`; the licence gates what a plugin's server checks, not
which plan bought it, and team is the same product at 10 seats instead of 2. This is a
design decision, not an omission: a feature or quota split between the plans was built
once and removed on purpose, so any future difference between pro and team beyond seat
count is a product decision to make explicitly — and the e2e test's plan assertions and
the per-plugin READMEs are the places that change with it. Until then, the honest team
pitch is per-seat arithmetic against the table above, nothing more.

No plugin has a free plan or a trial — every gated tool needs a paid licence. (A plugin
that wants client-side free features can declare them via `LicenseClient`'s `freeTier`
option; see `docs/LICENSING.md`.)

## Going live — two commands

Everything Stripe-side is provisioned by script; nothing is clicked together in the
dashboard. With the account's secret key and the URL the service will live at:

```bash
STRIPE_SECRET_KEY=sk_live_... BILLING_PUBLIC_URL=https://billing.yourdomain.com \
  node services/billing/scripts/setup-stripe.mjs
```

Idempotent — it ensures a Product and recurring Price per paid plan (found again by
deterministic product id and price lookup key; a repriced plan gets a new Price that takes
over the lookup key), ensures the webhook endpoint subscribed to the three events the
server handles, and writes the resulting ids and secrets to `.env` (git-ignored, `0600`).
Re-run it after changing `catalog.js` prices. `--recreate-webhook` rotates a lost signing
secret.

Then start the service:

```bash
node --env-file=services/billing/.env services/billing/server.js
```

or as a container on any host with a persistent volume — Fly, Railway, a VPS:

```bash
docker build -t plugin-suite-billing services/billing
docker run -p 8787:8787 --env-file services/billing/.env -v billing-data:/data plugin-suite-billing
```

### Deploying to fly

Fly's volumes are attached to one specific machine rather than shared across a fleet,
which matches this service's own assumption directly: the store is one local JSON file
with no database behind it yet, so it needs exactly one process holding it, on a real
block device (not a network filesystem), same as a VPS.

```bash
cd services/billing
fly launch --no-deploy --name plugin-suite-billing --region arn --dockerfile Dockerfile
# answers "no" to Postgres/Redis prompts — this service needs neither

fly volumes create data --region arn --size 1 --app plugin-suite-billing
```

Add the volume mount to the generated `fly.toml` (the app already sets
`BILLING_STORE_FILE=/data/store.json` and declares `/data` in the `Dockerfile`):

```toml
[mounts]
  source      = "data"
  destination = "/data"

[[services]]
  internal_port = 8787
```

Credentials go into Fly secrets, never into `fly.toml` or this repo — run this yourself
and paste the real values at the prompt (or pipe from your own secrets manager):

```bash
fly secrets set --app plugin-suite-billing \
  STRIPE_SECRET_KEY="$STRIPE_SECRET_KEY" \
  STRIPE_WEBHOOK_SECRET="$STRIPE_WEBHOOK_SECRET"

# The rest (BILLING_PUBLIC_URL and the 28 STRIPE_PRICE_* ids) aren't secret,
# so they can ride along as regular env vars from the generated .env:
fly secrets set --app plugin-suite-billing \
  $(grep -v -E '^(STRIPE_SECRET_KEY|STRIPE_WEBHOOK_SECRET)=' .env | tr '\n' ' ')

fly deploy --app plugin-suite-billing
fly scale count 1 --app plugin-suite-billing   # explicit: never more than one machine

fly certs create billing.codestudioplugin.com --app plugin-suite-billing
# then add the DNS records `fly certs show` prints at your domain registrar
```

Continuous deploys are wired up in `.github/workflows/deploy-billing.yml`: every
change to `services/billing/` that lands on `main` redeploys the app automatically.
It needs one repository secret, `FLY_API_TOKEN` — create an app-scoped deploy token
with `fly tokens create deploy --app plugin-suite-billing` and add it under the
repository's Settings → Secrets and variables → Actions. Until the secret exists the
workflow skips with a warning rather than failing.

`fly scale count 1` is the load-bearing line: a volume follows its machine, so scaling
out would either fail to attach a second one or (worse) hand a second instance an empty
disk while the first still holds the real data. Re-run
`node services/billing/scripts/setup-stripe.mjs` (see above) any time `catalog.js`
prices change, then `fly secrets set` the updated `STRIPE_PRICE_*` values and redeploy —
Fly does not read a new `.env` on its own.

(Cloud Run can also work here, but only pinned to a single instance with a Cloud Storage
FUSE volume mount — a real fit, since GCS FUSE is a network filesystem standing in for a
local disk, and its consistency model matters far less once only one process ever writes
to it. Fly's own volumes need none of that: they're a real block device from the start.)

Finally point the plugins at the deployment — baked into the archives in one command:

```bash
node scripts/bake-billing-url.mjs https://billing.yourdomain.com
node scripts/build.mjs
```

(Users can still override with `PLUGIN_SUITE_BILLING_URL` at runtime.)

## Configuration reference

`.env.example` lists the variables: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`,
`STRIPE_PRICE_DBS_PRO`, `STRIPE_PRICE_DBS_TEAM`, `BILLING_PUBLIC_URL` — all written by
`setup-stripe.mjs` — plus `BILLING_ALLOWED_ORIGINS` (comma-separated browser origins
allowed to call checkout/catalog, i.e. the storefront site), optional `PORT`
(default 8787), `BILLING_STORE_FILE` (default `data/store.json` beside the server,
`/data/store.json` in the container), and `STRIPE_API_BASE` (tests point this at a mock;
leave unset in production).

## Tests

`node services/billing/test/e2e.mjs` boots the real server against a mock Stripe and walks
every flow: key issuance through signed webhooks, entitlement and seat enforcement,
plugin scoping, usage idempotency, checkout session creation, webhook signature
rejection and replay dedupe, portal, cancellation, and the
`setup-stripe.mjs` provisioning script (including that re-runs create nothing new). CI
runs it on every push.
