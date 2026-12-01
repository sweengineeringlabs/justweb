import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { HerokuCloudConnectProvider } from "../core/heroku_provider.js";
import type { BearerTokenConfig } from "../api/provider.js";

// Heroku - real distinct deploy logic (a real gzipped-tarball build
// flow), not a plain DefaultCloudConnectProvider instance - see
// core/heroku_provider.ts.
justweb.providers.register({
  concern: "cloudConnect",
  strategy: "heroku",
  factory: (config?: BearerTokenConfig) =>
    new HerokuCloudConnectProvider(config ?? { token: "" }, createApiAdapter(createFetchAdapter()), config?.archiveStrategy ?? "core"),
});
