import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { AsanaPmConnectProvider } from "../core/asana_provider.js";
import type { BearerTokenConfig } from "../api/provider.js";

justweb.providers.register({
  concern: "pmConnect",
  strategy: "asana",
  factory: (config?: BearerTokenConfig) =>
    new AsanaPmConnectProvider(config ?? { token: "" }, createApiAdapter(createFetchAdapter())),
});
