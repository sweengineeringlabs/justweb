import { justweb } from "@justweb/application";
import { DefaultMemoryProvider } from "../core/default_memory_provider.js";
import type { MemoryProviderConfig } from "../api/provider.js";

justweb.providers.register({
  concern: "memory",
  strategy: "dummy",
  factory: (config?: MemoryProviderConfig) => new DefaultMemoryProvider(config),
});
