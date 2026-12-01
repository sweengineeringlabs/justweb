import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { BitbucketScmConnectProvider } from "../core/bitbucket_provider.js";
import type { BearerTokenConfig } from "../api/provider.js";

// Bitbucket - real distinct two-call logic (workspaces, then the first
// workspace's repos), not a DefaultScmConnectProvider instance - see
// core/bitbucket_provider.ts for why.
justweb.providers.register({
  concern: "scmConnect",
  strategy: "bitbucket",
  factory: (config?: BearerTokenConfig) =>
    new BitbucketScmConnectProvider(config ?? { token: "" }, createApiAdapter(createFetchAdapter())),
});
