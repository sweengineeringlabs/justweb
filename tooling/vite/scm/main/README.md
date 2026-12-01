# @justweb/vite

Config codegen + HMR for JustJS applications.

Reads `justweb.config.toml` and generates `src/core/app.gen.ts` with strategy imports and `JustJS.boot()` call.

## Usage

The project must pin `mweb` 0.10.2 and provide its clean generated manifest.
Install and generate the artifacts before Vite code generation:

```bash
jweb toolchain install
jweb generate
jweb check
bun run codegen
bun run dev
```

Watches for changes to `justweb.config.toml` and regenerates `src/core/app.gen.ts`.

## Config Example

`on`/`except` are split into `_routes`/`_components` variants (justjs#60) —
a flat list is ambiguous about whether its entries are route paths or
component tags, so there's no single `on`/`except` key:

```toml
# justweb.config.toml
[justweb]
generator_version = "0.10.2"
generator_revision = "58142a595393f3975a54f096f85a0812ca8ebb42"
artifact_schema = 1
artifact_manifest = "public/justweb-artifacts.gen.json"

[security]
strategy = "oauth"
on_routes = ["/dashboard", "/account"]
on_components = ["x-user-menu"]
except_routes = ["/login"]

[observability]
strategy = "datadog"
all = true
```

Generated output nests every concern under a single `aspects` object,
matching `@justweb/application`'s `BootConfig.aspects: Record<string,
AspectConfig>` exactly — `BootValidator`/`boot()`'s resolve-and-weave loop
only ever reads aspect declarations from this nested shape, never from
top-level `security`/`observability`/etc. keys:

```typescript
// src/core/app.gen.ts (generated, do not edit)
import { justweb } from "@justweb/application"
import "@justweb/aop-security-oauth"
import "@justweb/aop-observability-datadog"

// The generated boot helper embeds the verified contract and manifest.
await justweb.boot({
  routes, registry, domAddressMap,
  justwebContract: JUSTWEB_CONTRACT,
  justwebManifest: JUSTWEB_MANIFEST,
  aspects: {
    security: {
      strategy: "oauth",
      routes: { on: ["/dashboard", "/account"], except: ["/login"] },
      components: { on: ["x-user-menu"] },
    },
    observability: { strategy: "datadog" },
  },
})
```

## Stability

Uses artifacts from the [contract spec](../../../../docs/POC-CONTRACT-SPEC.md):
- `routes.gen.json` — validates routes exist
- `registry.gen.ts` — validates component tags exist
- `importmap.gen.json` — reads available strategy imports
- `public/justweb-artifacts.gen.json` — verifies the generator identity and every artifact SHA-256
