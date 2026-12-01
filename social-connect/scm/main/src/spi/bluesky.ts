import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { BlueskySocialConnectProvider } from "../core/bluesky_provider.js";
import type { AppPasswordConfig } from "../api/provider.js";

// Bluesky - real distinct 2-step session-exchange logic, not a
// DefaultSocialConnectProvider instance - see core/bluesky_provider.ts.
justweb.providers.register({
  concern: "socialConnect",
  strategy: "bluesky",
  factory: (config?: AppPasswordConfig) =>
    new BlueskySocialConnectProvider(config ?? { identifier: "", appPassword: "" }, createApiAdapter(createFetchAdapter())),
});
