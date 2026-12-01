import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { GeminiImageConnectProvider } from "../core/gemini_provider.js";
import type { BearerTokenConfig } from "../api/provider.js";

justweb.providers.register({
  concern: "imageConnect",
  strategy: "gemini",
  factory: (config?: BearerTokenConfig) =>
    new GeminiImageConnectProvider(config ?? { token: "" }, createApiAdapter(createFetchAdapter())),
});
