import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { NetlifyCloudConnectProvider } from "../core/netlify_provider.js";
import type { BearerTokenConfig } from "../api/provider.js";

// Netlify - real distinct deploy logic (a real digest-based deploy
// flow), not a plain DefaultCloudConnectProvider instance - see
// core/netlify_provider.ts.
justweb.providers.register({
  concern: "cloudConnect",
  strategy: "netlify",
  factory: (config?: BearerTokenConfig) =>
    new NetlifyCloudConnectProvider(config ?? { token: "" }, createApiAdapter(createFetchAdapter())),
});
