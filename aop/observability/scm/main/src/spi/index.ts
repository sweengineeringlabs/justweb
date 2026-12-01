import { justweb } from "@justweb/application"
import { DefaultObservabilityProvider } from "../core/default_observability.js"
import type { ObservabilityProviderConfig } from "../api/api_provider.js"

const provider = new DefaultObservabilityProvider()
justweb.providers.register({ concern: "observability", strategy: "noop", factory: (config?: ObservabilityProviderConfig) => provider.factory(config) })
