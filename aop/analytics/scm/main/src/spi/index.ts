import { justweb } from "@justweb/application"
import { DefaultAnalyticsProvider } from "../core/default_analytics.js"
import type { AnalyticsProviderConfig } from "../api/api_provider.js"

const provider = new DefaultAnalyticsProvider()
justweb.providers.register({ concern: "analytics", strategy: "noop", factory: (config?: AnalyticsProviderConfig) => provider.factory(config) })
