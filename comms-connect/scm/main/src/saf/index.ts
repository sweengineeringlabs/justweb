export type { CommsConnectProvider, CommsResource, CommsMessage, BearerTokenConfig } from "../api/provider.js";
export { CommsConnectProviderError } from "../api/provider.js";

// Same justjs#91-pattern fix @justweb/ai-assist's/@justweb/cloud-connect's/
// @justweb/scm-connect's own saf/index.ts applies - importing this
// module's own spi/index.ts for its side effect means a bare
// `import { createCommsConnectProvider } from "@justweb/comms-connect"`
// genuinely self-registers all 3 strategies.
import "../spi/index.js";

import { justweb } from "@justweb/application";
import type { CommsConnectProvider, BearerTokenConfig } from "../api/provider.js";
import { CommsConnectProviderError } from "../api/provider.js";

// Factory, not a direct class re-export (core_not_exported_directly) -
// callers depend on the CommsConnectProvider contract, never a concrete
// provider class name. Resolves through the same justweb.providers
// registry spi/ already populated - same corrected pattern
// @justweb/cloud-connect's/@justweb/scm-connect's own saf/index.ts uses.
export function createCommsConnectProvider(strategy: string, config: BearerTokenConfig): CommsConnectProvider {
  const spec = justweb.providers.resolve("commsConnect", strategy);
  if (!spec) {
    throw new CommsConnectProviderError("UNKNOWN_STRATEGY", `@justweb/comms-connect: unknown strategy "${strategy}".`);
  }
  return spec.factory(config) as CommsConnectProvider;
}
