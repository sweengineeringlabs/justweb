import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { OpenAiImageConnectProvider } from "../core/openai_provider.js";
import type { BearerTokenConfig } from "../api/provider.js";

justweb.providers.register({
  concern: "imageConnect",
  strategy: "openai",
  factory: (config?: BearerTokenConfig) =>
    new OpenAiImageConnectProvider(config ?? { token: "" }, createApiAdapter(createFetchAdapter())),
});
