import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { LinearPmConnectProvider } from "../core/linear_provider.js";
import type { BearerTokenConfig } from "../api/provider.js";

justweb.providers.register({
  concern: "pmConnect",
  strategy: "linear",
  factory: (config?: BearerTokenConfig) =>
    new LinearPmConnectProvider(config ?? { token: "" }, createApiAdapter(createFetchAdapter())),
});
