/**
 * Plan catalog for every plugin the billing service sells.
 *
 * Feature strings must match what each plugin's MCP server gates with
 * requireFeature(); meter names must match what it passes to checkQuota()
 * and recordUsage(). There is no trial plan — every licence is bought
 * through Stripe Checkout. Paid plans name the env var that holds their
 * Stripe Price id so no live id is committed.
 */

export const CATALOG = {
  'diagnose-by-sound': {
    name: 'Diagnose by Sound',
    code: 'DBS',
    plans: {
      pro: {
        price: 1200,
        interval: 'month',
        features: ['diagnose', 'repair_plan', 'history'],
        limits: { diagnoses_per_month: -1 },
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_DBS_PRO',
      },
      team: {
        price: 5900,
        interval: 'month',
        features: ['diagnose', 'repair_plan', 'history'],
        limits: { diagnoses_per_month: -1 },
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_DBS_TEAM',
      },
      pro_yearly: {
        price: 12000,
        interval: 'year',
        features: ['diagnose', 'repair_plan', 'history'],
        limits: { diagnoses_per_month: -1 },
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_DBS_PRO_YEAR',
      },
      team_yearly: {
        price: 59000,
        interval: 'year',
        features: ['diagnose', 'repair_plan', 'history'],
        limits: { diagnoses_per_month: -1 },
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_DBS_TEAM_YEAR',
      },
    },
  },
  'ghost-post-preview': {
    name: 'Ghost Post Preview',
    code: 'GPP',
    plans: {
      pro: {
        price: 1900,
        interval: 'month',
        features: ['lint', 'history'],
        limits: { previews_per_month: -1 },
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_GPP_PRO',
      },
      team: {
        price: 8900,
        interval: 'month',
        features: ['lint', 'history'],
        limits: { previews_per_month: -1 },
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_GPP_TEAM',
      },
      pro_yearly: {
        price: 19000,
        interval: 'year',
        features: ['lint', 'history'],
        limits: { previews_per_month: -1 },
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_GPP_PRO_YEAR',
      },
      team_yearly: {
        price: 89000,
        interval: 'year',
        features: ['lint', 'history'],
        limits: { previews_per_month: -1 },
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_GPP_TEAM_YEAR',
      },
    },
  },
  'professor-mind-reader': {
    name: 'Professor Mind-Reader',
    code: 'PMR',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PMR_PRO',
      },
      team: {
        price: 2500,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PMR_TEAM',
      },
      pro_yearly: {
        price: 9000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PMR_PRO_YEAR',
      },
      team_yearly: {
        price: 25000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PMR_TEAM_YEAR',
      },
    },
  },
  'five-minute-fluency': {
    name: '5-Minute Fluency',
    code: 'FMF',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 1000,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_FMF_PRO',
      },
      team: {
        price: 3000,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_FMF_TEAM',
      },
      pro_yearly: {
        price: 10000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_FMF_PRO_YEAR',
      },
      team_yearly: {
        price: 30000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_FMF_TEAM_YEAR',
      },
    },
  },
  'trail-split': {
    name: 'Trail Split',
    code: 'TSP',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 500,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_TSP_PRO',
      },
      team: {
        price: 1500,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_TSP_TEAM',
      },
      pro_yearly: {
        price: 1500,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_TSP_PRO_YEAR',
      },
      team_yearly: {
        price: 4500,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_TSP_TEAM_YEAR',
      },
    },
  },
  'podcast-video-studio': {
    name: 'Podcast & Video Studio',
    code: 'PVS',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 2900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PVS_PRO',
      },
      team: {
        price: 24900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PVS_TEAM',
      },
      pro_yearly: {
        price: 29000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PVS_PRO_YEAR',
      },
      team_yearly: {
        price: 249000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PVS_TEAM_YEAR',
      },
    },
  },
  'customer-sales-support': {
    name: 'Customer Sales Support',
    code: 'CSS',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 19900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_CSS_PRO',
      },
      team: {
        price: 49900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_CSS_TEAM',
      },
      pro_yearly: {
        price: 199000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_CSS_PRO_YEAR',
      },
      team_yearly: {
        price: 499000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_CSS_TEAM_YEAR',
      },
    },
  },
  'haptic-feedback-mapper': {
    name: 'Haptic Feedback Mapper',
    code: 'HFM',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 1200,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_HFM_PRO',
      },
      team: {
        price: 4900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_HFM_TEAM',
      },
      pro_yearly: {
        price: 12000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_HFM_PRO_YEAR',
      },
      team_yearly: {
        price: 49000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_HFM_TEAM_YEAR',
      },
    },
  },
  'mental-health-chatbot': {
    name: 'Mental-Health Chatbot',
    code: 'MHC',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_MHC_PRO',
      },
      team: {
        price: 25000,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_MHC_TEAM',
      },
      pro_yearly: {
        price: 9000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_MHC_PRO_YEAR',
      },
      team_yearly: {
        price: 250000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_MHC_TEAM_YEAR',
      },
    },
  },
  'neural-link-intention-layer': {
    name: 'Neural-Link Intention Layer',
    code: 'NLI',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 1500,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_NLI_PRO',
      },
      team: {
        price: 5900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_NLI_TEAM',
      },
      pro_yearly: {
        price: 15000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_NLI_PRO_YEAR',
      },
      team_yearly: {
        price: 59000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_NLI_TEAM_YEAR',
      },
    },
  },
  'generative-digital-twin': {
    name: 'Generative Digital Twin',
    code: 'GDT',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 2900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_GDT_PRO',
      },
      team: {
        price: 9900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_GDT_TEAM',
      },
      pro_yearly: {
        price: 29000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_GDT_PRO_YEAR',
      },
      team_yearly: {
        price: 99000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_GDT_TEAM_YEAR',
      },
    },
  },
  'emotional-resonance-analyzer': {
    name: 'Emotional Resonance Analyzer',
    code: 'ERA',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 3900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_ERA_PRO',
      },
      team: {
        price: 14900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_ERA_TEAM',
      },
      pro_yearly: {
        price: 39000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_ERA_PRO_YEAR',
      },
      team_yearly: {
        price: 149000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_ERA_TEAM_YEAR',
      },
    },
  },
  'code-to-visual-interpreter': {
    name: 'Code-to-Visual Interpreter',
    code: 'CVI',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 1900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_CVI_PRO',
      },
      team: {
        price: 9900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_CVI_TEAM',
      },
      pro_yearly: {
        price: 19000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_CVI_PRO_YEAR',
      },
      team_yearly: {
        price: 99000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_CVI_TEAM_YEAR',
      },
    },
  },
  'predictive-resource-allocation': {
    name: 'Predictive Resource Allocation',
    code: 'PRA',
    // The plugin's MCP server gates its licensed tools on the 'tools' feature.
    plans: {
      pro: {
        price: 4900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PRA_PRO',
      },
      team: {
        price: 19900,
        interval: 'month',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PRA_TEAM',
      },
      pro_yearly: {
        price: 49000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 2,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PRA_PRO_YEAR',
      },
      team_yearly: {
        price: 199000,
        interval: 'year',
        features: ['tools'],
        limits: {},
        seats: 10,
        available: true,
        stripe_price_env: 'STRIPE_PRICE_PRA_TEAM_YEAR',
      },
    },
  },
};

export function plugin(pluginId) {
  return Object.hasOwn(CATALOG, pluginId) ? CATALOG[pluginId] : null;
}

export function plan(pluginId, planId) {
  const entry = plugin(pluginId);
  if (!entry || !Object.hasOwn(entry.plans, planId)) return null;
  return entry.plans[planId];
}

/**
 * -1 is how a plan declares "no ceiling" internally; every outward-facing
 * response says so as `null` instead; `-1 per month` on a public pricing
 * page is a rendering bug waiting to happen, not a number worth exposing.
 */
export function outwardLimits(limits) {
  return Object.fromEntries(Object.entries(limits).map(([meter, limit]) => [meter, limit === -1 ? null : limit]));
}

/**
 * Whether a plan can actually be bought right now.
 *
 * `available` in the table above is the editorial half of the answer — "we
 * intend to sell this". The other half is operational: POST /v1/checkout
 * answers 503 plan_not_configured when process.env[stripe_price_env] is
 * unset, so a plan whose price id was never provisioned is not purchasable
 * no matter what the table says. Reporting the table's flag alone let the
 * storefront and the plugins' own list_plans advertise a Buy button that
 * could only ever 503, which is how a whole plugin's launch went unnoticed.
 * Both halves must hold.
 */
export function isPurchasable(planDef, env = process.env) {
  if (!planDef || planDef.available !== true) return false;
  if (!planDef.price) return false;
  return Boolean(env[planDef.stripe_price_env]);
}

/** The shape GET /v1/catalog/:pluginId returns, matching the client's list_plans. */
export function publicCatalog(pluginId, env = process.env) {
  const entry = plugin(pluginId);
  if (!entry) return null;
  return {
    name: entry.name,
    plans: Object.entries(entry.plans).map(([id, p]) => ({
      id,
      price: p.price,
      interval: p.interval,
      features: p.features,
      limits: outwardLimits(p.limits),
      seats: p.seats,
      available: isPurchasable(p, env),
    })),
  };
}

/** The whole storefront in one response: every plugin with its public plans. */
export function fullCatalog(env = process.env) {
  return {
    plugins: Object.keys(CATALOG).map((id) => ({ id, ...publicCatalog(id, env) })),
  };
}
