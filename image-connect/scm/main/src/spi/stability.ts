import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { StabilityImageConnectProvider } from "../core/stability_provider.js";
import type { BearerTokenConfig } from "../api/provider.js";

justweb.providers.register({
  concern: "imageConnect",
  strategy: "stability",
  factory: (config?: BearerTokenConfig) =>
    new StabilityImageConnectProvider(config ?? { token: "" }, createApiAdapter(createFetchAdapter())),
});
