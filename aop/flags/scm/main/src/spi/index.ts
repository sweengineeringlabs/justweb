import { justweb } from "@justweb/application"
import { DefaultFlagsProvider } from "../core/default_flags.js"
import type { FlagsProviderConfig } from "../api/api_provider.js"

const provider = new DefaultFlagsProvider()
justweb.providers.register({ concern: "flags", strategy: "noop", factory: (config?: FlagsProviderConfig) => provider.factory(config) })
