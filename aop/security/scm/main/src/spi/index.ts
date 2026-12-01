import { justweb } from "@justweb/application"
import { DefaultSecurityProvider } from "../core/default_security.js"
import { BearerSecurityProvider } from "../core/bearer_security.js"
import type { SecurityProviderConfig } from "../api/api_provider.js"

const provider = new DefaultSecurityProvider()

justweb.providers.register({
  concern: "security",
  strategy: "noop",
  factory: (config?: SecurityProviderConfig) => provider.factory(config),
})

const bearerProvider = new BearerSecurityProvider()

justweb.providers.register({
  concern: "security",
  strategy: "bearer",
  factory: (config?: SecurityProviderConfig) => bearerProvider.factory(config),
})
