export type { ScmConnectProvider, ScmResource, BearerTokenConfig } from "../api/provider.js";
export { ScmConnectProviderError } from "../api/provider.js";
// Plain exported functions, not a registered `justweb.providers` strategy -
// they don't implement the ScmConnectProvider contract themselves, only
// produce the token that later gets passed into createScmConnectProvider
// ("github", {token}). Same precedent as @justweb/pm-connect's
// buildJiraAuthorizationUrl/exchangeJiraAuthorizationCode.
export type { GithubDeviceCodeConfig, GithubDeviceCodeSession } from "../core/github_device_flow.js";
export { requestGithubDeviceCode, pollGithubDeviceToken } from "../core/github_device_flow.js";
export type {
  DashboardAnalyticsProvider,
  DashboardAnalyticsSnapshot,
  AnalyticsMetric,
  TrendingItem,
  ActivityItem,
  AnalyticsProviderConfig,
} from "../api/analytics.js";
export { DashboardAnalyticsProviderError } from "../api/analytics.js";

// Same justjs#91-pattern fix @justweb/ai-assist's/@justweb/cloud-connect's
// own saf/index.ts applies - importing this module's own spi/index.ts
// for its side effect means a bare `import { createScmConnectProvider }
// from "@justweb/scm-connect"` genuinely self-registers all 3 strategies.
import "../spi/index.js";

import { justweb } from "@justweb/application";
import type { ScmConnectProvider, BearerTokenConfig } from "../api/provider.js";
import { ScmConnectProviderError } from "../api/provider.js";
import type { DashboardAnalyticsProvider, AnalyticsProviderConfig } from "../api/analytics.js";
import { DashboardAnalyticsProviderError } from "../api/analytics.js";

// Factory, not a direct class re-export (core_not_exported_directly) -
// callers depend on the ScmConnectProvider contract, never a concrete
// provider class name. Resolves through the same justweb.providers
// registry spi/ already populated (the `import "../spi/index.js"` above
// guarantees every strategy is registered before this can be called)
// rather than duplicating each provider's config/lookup here - same
// corrected pattern @justweb/cloud-connect's own saf/index.ts uses.
export function createScmConnectProvider(strategy: string, config: BearerTokenConfig): ScmConnectProvider {
  const spec = justweb.providers.resolve("scmConnect", strategy);
  if (!spec) {
    throw new ScmConnectProviderError("UNKNOWN_STRATEGY", `@justweb/scm-connect: unknown strategy "${strategy}".`);
  }
  return spec.factory(config) as ScmConnectProvider;
}

// Same factory pattern, separate concern ("dashboardAnalytics", justjs#139)
// - only "testscm" exists today (see spi/test_dashboard_analytics.ts);
// real per-provider strategies (github/gitlab/bitbucket) land once each
// provider's own notifications/activity API is wired up.
export function createScmDashboardAnalyticsProvider(strategy: string, config: AnalyticsProviderConfig): DashboardAnalyticsProvider {
  const spec = justweb.providers.resolve("dashboardAnalytics", strategy);
  if (!spec) {
    throw new DashboardAnalyticsProviderError("UNKNOWN_STRATEGY", `@justweb/scm-connect: unknown strategy "${strategy}".`);
  }
  return spec.factory(config) as DashboardAnalyticsProvider;
}
