# @justweb/transport

OSI Transport Layer — API adapters, caching, request handling.

Depends on @justweb/network. Provides ApiAdapter and CacheAdapter for higher-level data transport.

## Adapters

- **ApiAdapter** — HTTP API calls with request/response transformation
- **CacheAdapter** — In-memory request caching with TTL

## Usage

```typescript
import { createApiAdapter, createCacheAdapter } from "@justweb/transport"
import { createFetchAdapter } from "@justweb/network"

const api = createApiAdapter(createFetchAdapter())
const cache = createCacheAdapter()

const response = await api.post("/api/users", { name: "Alice" })
const cached = (await cache.get("users")) ?? (await api.get("/api/users")).data
```

## Stability

Second OSI layer — builds on network adapters to provide request/response handling.
