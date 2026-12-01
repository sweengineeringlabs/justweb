import { justweb } from "@justweb/application"
import { DefaultThemingProvider } from "../core/default_theming.js"
import { TokensThemingProvider } from "../core/tokens_theming.js"
import type { ThemingProviderConfig } from "../api/api_provider.js"

const provider = new DefaultThemingProvider()
justweb.providers.register({ concern: "theming", strategy: "noop", factory: (config?: ThemingProviderConfig) => provider.factory(config) })

const tokensProvider = new TokensThemingProvider()
justweb.providers.register({ concern: "theming", strategy: "tokens", factory: (config?: ThemingProviderConfig) => tokensProvider.factory(config) })
