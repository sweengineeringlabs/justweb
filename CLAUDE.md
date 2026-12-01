# CLAUDE.md

## What JustJS is

JustJS is the UI domain layer — the frontend equivalent of what `edge-domain` is for the backend.

> _JavaScript components that just run in the browser._

The developer writes a `*_component.yaml` with MachineWeb (`mweb`). Places an HTML tag. Everything else flows — routing, auth, state, API transport, lifecycle, CSS, observability, platform delivery — all for free.

## Architecture

See `docs/adr/ADR-0001-ui-domain-layer.md` and the full decision in `sweengineeringlabs/machineweb` at `docs/3-design/adr/ADR-0004-justjs.md`.

### Four layers
- **Network** — raw browser APIs (fetch, WebSocket, Service Worker, Custom Elements)
- **Transport** — how data moves (ApiAdapter, WsAdapter, CacheAdapter)
- **Application** — component execution (Component, Lifecycle, Router, ComponentRegistry, InteractionProxy)
- **Data** — platform-agnostic state (FeatureStore, signals, UIEventBus)

### Aspects (cross-cutting, woven via SPI)
Security, Observability, i18n, Feature Flags, Analytics, Theming, and custom `JustWebAspect` plugins.

### SPI pattern
`JustJS.boot()` declares aspects by **strategy name** — never by importing an implementation. Providers self-register. Swap strategy name → nothing else changes.

### Boot-time validation (hard invariant)
Every route and component tag in `.on([])` / `.except([])` is validated against `routes.gen.json` and `registry.gen.ts` before any layer starts. Unknown target = `BootError`.

## Workspace layout

```
packages/
  core/     — @justweb/core    — domain contracts (interfaces only, zero deps)
  browser/  — @justweb/browser — browser runtime (all four layers + aspects)
  native/   — @justweb/native  — iOS/Android adapter (stub, blocked on justweb#43)
  mobile/   — @justweb/mobile  — mobile adapter (stub, blocked on justweb#43)
  desktop/  — @justweb/desktop — desktop adapter (stub, blocked on justweb#43)
docs/adr/   — architecture decisions
```

### SAF — Service Abstraction Framework (every package)
- `src/api/`  — contracts: interfaces, errors, types — zero dependencies
- `src/core/` — implementations — never imported by consumers
- `src/saf/`  — Service Abstraction Facade — sole public export surface
- `src/spi/`  — Service Provider Implementation — extension hooks, providers self-register

## Commands

Use Bun 1.4.2; see [tooling runtime boundaries and validation](docs/bun-tooling.md).

```bash
bun install --frozen-lockfile
bun run build
bun run typecheck
bun run test
bun run check:docs   # doc links and pinned versions (mweb, Rust, Bun, CLI ref)
```

## Key invariants
- `@justweb/core` has zero runtime dependencies — interfaces only
- Consumers import from `@justweb/core` or `@justweb/browser` SAF surface only — never from `core/` or `api/` directly
- `JustJS.boot()` never imports an aspect implementation — SPI only
- Boot-time validation runs before any layer initialises — app never starts in invalid state
