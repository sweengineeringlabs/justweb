# Changelog

## v0.37.0 — 2026-12-01

- **Breaking:** renamed all `@justjs/*` workspace packages to `@justweb/*` and renamed
  the root workspace package to `justweb` (#176).
- **Breaking:** renamed the public runtime entrypoint and types in `@justweb/application`
  from `justjs` / `JustJS*` to `justweb` / `JustWeb*` (`justweb.boot(...)`,
  `justweb.router`, `justweb.lifecycle`, `justweb.providers`, `JustWebBoot`,
  `JustWebInstance`, `JustWebProviderRegistry`, `JustWebAspect`).
- Migrated all example workspaces, `@justweb/vite` config codegen, `scm/vendor-external.sh`,
  CI workflows, and documentation from `justjs` + `justjs.config.toml` to `jweb` `0.2.0`
  (`e007f4b0b8d9e52b6845bab8a20c1a55597e18d5`) and `justweb.config.toml`.

## v0.36.0 — 2026-12-01

- Updated framework generator contracts (`SUPPORTED_JUSTWEB_GENERATOR_VERSION` and
  `SUPPORTED_JUSTWEB_GENERATOR_REVISION`), CI pins, documentation, and all four example
  projects (`hello-justjs`, `cross-target-demo`, `agentic-memory-demo`, `ai-code-editor`)
  to `mweb` `0.10.2` (`58142a595393f3975a54f096f85a0812ca8ebb42`) and `justjs` `0.1.5`
  (`ae31e7638a735039c3aa2a184fe06198b5ad94ea`).
- Migrated all four example workspaces to TypeScript `^7.0.2` and regenerated checked-in
  `mweb` `0.10.2` artifacts, including `src/shared/browser-sdk` host helpers and example
  `tooling` TypeScript configs.
- Documented and verified the fresh `justjs new` starter-to-`justjs.boot(...)` path
  using vendored framework tarballs and real `mweb` `0.10.2` artifact manifests (#174).

## v0.35.0 — 2026-11-09

- Merged the API naming refactor into the current framework: application API files
  use `api_*.ts`, and six AOP provider interfaces use `api_provider.ts`. Updated
  internal imports while preserving current runtime implementations and public
  package exports. Integration test filenames use the existing `_int_test` convention.
- Includes the repository rename, pinned-toolchain documentation and mweb 0.5.0
  integration changes since repository tag v0.34.0.
- Manual GitHub release with source and vendored package archives. Repository tags
  identify framework snapshots; package.json versions retain their existing values.
  No packages are published to an npm registry. See
  [manual releases](docs/6-deployment/manual-release.md).

## 2026-11-08

- Migrated framework generator contracts, four example pins and generated artifacts,
  and CI from legacy `justw` 0.1.2 to `mweb` 0.5.0. Verified locally end to end
  alongside `justweb-dev` v0.1.4.

- Renamed the framework repository from `sweengineeringlabs/justjs` to
  `sweengineeringlabs/justweb` (#169). The former GitHub URL redirects to this repository.
- The generator repository is `sweengineeringlabs/machineweb`. Consumers that used
  `sweengineeringlabs/justweb` for the generator must use `machineweb` directly.
- This repository rename preserves `@justjs/*` package names, the `justjs` CLI command,
  and `justjs.config.toml`. Do not recreate a repository at the old `justjs` name;
  reusing that name would break its redirect.
