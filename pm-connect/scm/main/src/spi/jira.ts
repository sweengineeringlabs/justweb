import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { JiraPmConnectProvider } from "../core/jira_provider.js";
import type { JiraSessionConfig } from "../api/provider.js";

justweb.providers.register({
  concern: "pmConnect",
  strategy: "jira",
  factory: (config?: JiraSessionConfig) =>
    new JiraPmConnectProvider(config ?? { accessToken: "", cloudId: "" }, createApiAdapter(createFetchAdapter())),
});
