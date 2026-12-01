export type { SocialConnectProvider, SocialResource, BearerTokenConfig, AppPasswordConfig, ClientCredentialsConfig, SocialConnectProviderConfig } from "../api/provider.js";
export { SocialConnectProviderError } from "../api/provider.js";
export type {
  DashboardAnalyticsProvider,
  DashboardAnalyticsSnapshot,
  AnalyticsMetric,
  TrendingItem,
  ActivityItem,
  AnalyticsProviderConfig,
} from "../api/analytics.js";
export { DashboardAnalyticsProviderError } from "../api/analytics.js";

// Same justjs#91-pattern fix @justweb/ai-assist's/@justweb/cloud-connect's/
// @justweb/scm-connect's/@justweb/comms-connect's own saf/index.ts applies -
// importing this module's own spi/index.ts for its side effect means a
// bare `import { createSocialConnectProvider } from "@justweb/social-connect"`
// genuinely self-registers all 3 strategies.
import "../spi/index.js";

import { justweb } from "@justweb/application";
import type { SocialConnectProvider, SocialConnectProviderConfig } from "../api/provider.js";
import { SocialConnectProviderError } from "../api/provider.js";
import type { DashboardAnalyticsProvider, AnalyticsProviderConfig } from "../api/analytics.js";
import { DashboardAnalyticsProviderError } from "../api/analytics.js";

// Factory, not a direct class re-export (core_not_exported_directly) -
// callers depend on the SocialConnectProvider contract, never a
// concrete provider class name. Resolves through the same
// justweb.providers registry spi/ already populated - same corrected
// pattern @justweb/cloud-connect's/@justweb/scm-connect's/
// @justweb/comms-connect's own saf/index.ts uses.
export function createSocialConnectProvider(strategy: string, config: SocialConnectProviderConfig): SocialConnectProvider {
  const spec = justweb.providers.resolve("socialConnect", strategy);
  if (!spec) {
    throw new SocialConnectProviderError("UNKNOWN_STRATEGY", `@justweb/social-connect: unknown strategy "${strategy}".`);
  }
  return spec.factory(config) as SocialConnectProvider;
}

// Same factory pattern, separate concern ("dashboardAnalytics") - only
// "test" exists today (see spi/test_dashboard_analytics.ts); real
// per-provider strategies (mastodon/bluesky/...) land once each
// provider's own notification/engagement API is wired up.
export function createDashboardAnalyticsProvider(strategy: string, config: AnalyticsProviderConfig): DashboardAnalyticsProvider {
  const spec = justweb.providers.resolve("dashboardAnalytics", strategy);
  if (!spec) {
    throw new DashboardAnalyticsProviderError("UNKNOWN_STRATEGY", `@justweb/social-connect: unknown strategy "${strategy}".`);
  }
  return spec.factory(config) as DashboardAnalyticsProvider;
}
