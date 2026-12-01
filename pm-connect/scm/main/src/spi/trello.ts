import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { TrelloPmConnectProvider } from "../core/trello_provider.js";
import type { TrelloCredentialsConfig } from "../api/provider.js";

justweb.providers.register({
  concern: "pmConnect",
  strategy: "trello",
  factory: (config?: TrelloCredentialsConfig) =>
    new TrelloPmConnectProvider(config ?? { apiKey: "", token: "" }, createApiAdapter(createFetchAdapter())),
});
