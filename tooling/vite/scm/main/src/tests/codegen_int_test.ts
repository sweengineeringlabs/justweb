import { describe, it, expect } from "bun:test"
import { generateCodeWithStrategies } from "../saf/index.js"
import type { JustJSConfig } from "../api/config"

const mockStrategies = new Map([
  ["@justweb/aop-security-oauth", "/vendor/security-oauth.js"],
  ["@justweb/aop-security-saml", "/vendor/security-saml.js"],
  ["@justweb/aop-observability-datadog", "/vendor/observability-datadog.js"],
  ["@justweb/aop-observability-prometheus", "/vendor/observability-prometheus.js"],
  ["@justweb/aop-flags-launchdarkly", "/vendor/flags-launchdarkly.js"],
  ["@justweb/aop-analytics-segment", "/vendor/analytics-segment.js"],
  ["@justweb/aop-theming-runtime", "/vendor/theming-runtime.js"],
  ["@justweb/aop-i18n-intl", "/vendor/i18n-intl.js"],
])

const justwebManifest = {
  format: "justweb-artifact-manifest" as const,
  formatVersion: 1 as const,
  generator: { name: "mweb", version: "0.10.2", revision: "58142a595393f3975a54f096f85a0812ca8ebb42", sourceDirty: false },
  artifacts: [],
}
const justweb = {
  generator_version: "0.10.2",
  generator_revision: "58142a595393f3975a54f096f85a0812ca8ebb42",
  artifact_schema: 1,
  artifact_manifest: "public/justweb-artifacts.gen.json",
}

describe("codegen", () => {
  describe("generateCodeWithStrategies", () => {
    it("resolves package aliases without requiring Vite aliases", () => {
      const concerns = ["security", "observability", "flags", "analytics", "theming", "i18n"]
      const strategies = new Map(concerns.map(name => [`@justweb/aop-${name}-noop`, `@justweb/aop-${name}`]))
      const config = { justweb, ...Object.fromEntries(concerns.map(name => [name, { strategy: "noop" }])) }
      const output = generateCodeWithStrategies(config, strategies, justwebManifest)
      for (const name of concerns) {
        expect(output.imports).toContain(`import "@justweb/aop-${name}"`)
        expect(output.code).not.toContain(`@justweb/aop-${name}-noop`)
      }
    })

    it("test_generate_empty_config_produces_minimal_boot", () => {
      const config: JustJSConfig = { justweb }
      const output = generateCodeWithStrategies(config, mockStrategies, justwebManifest)

      expect(output.code).toContain("justweb.boot")
      expect(output.imports).toHaveLength(0)
    })

    it("test_generate_single_strategy_produces_import", () => {
      const config: JustJSConfig = {
        justweb,
        security: {
          strategy: "oauth",
          on_routes: ["/dashboard"],
        },
      }

      const output = generateCodeWithStrategies(config, mockStrategies, justwebManifest)

      expect(output.code).toContain('import "@justweb/aop-security-oauth"')
      expect(output.imports).toContain('import "@justweb/aop-security-oauth"')
      expect(output.code).toContain("security")
    })

    it("test_generate_multiple_strategies_produces_all_imports", () => {
      const config: JustJSConfig = {
        justweb,
        security: { strategy: "oauth", on_routes: ["/"] },
        observability: { strategy: "datadog", all: true },
        flags: { strategy: "launchdarkly" },
      }

      const output = generateCodeWithStrategies(config, mockStrategies, justwebManifest)

      expect(output.imports).toHaveLength(3)
      expect(output.code).toContain("security")
      expect(output.code).toContain("observability")
      expect(output.code).toContain("flags")
    })

    it("test_generate_config_with_routes_included", () => {
      const config: JustJSConfig = {
        justweb,
        security: {
          strategy: "oauth",
          on_routes: ["/dashboard", "/account"],
        },
      }

      const output = generateCodeWithStrategies(config, mockStrategies, justwebManifest)

      expect(output.code).toContain('"/dashboard"')
      expect(output.code).toContain('"/account"')
      expect(output.code).toContain('"on"')
    })

    it("test_generate_nests_every_concern_under_a_single_aspects_key_matching_BootConfig_aspects (justjs#60)", () => {
      // @justweb/application's BootConfig only reads aspect declarations from
      // a nested `aspects: Record<string, AspectConfig>` map - a flat
      // top-level `security`/`observability`/etc. key is silently ignored by
      // both BootValidator and boot()'s resolve/weave loop (confirmed:
      // application/api/boot.ts's BootConfig has no top-level fields for
      // these at all, only `[key: string]: unknown`). This test evaluates
      // the generated output for real, not just string-matching, so a
      // regression back to flat top-level keys would actually fail this.
      const config: JustJSConfig = {
        justweb,
        security: {
          strategy: "oauth",
          on_routes: ["/dashboard", "/account"],
          on_components: ["x-user-menu"],
          except_routes: ["/login"],
        },
      }

      const output = generateCodeWithStrategies(config, mockStrategies, justwebManifest)
      const bootConfigMatch = output.code.match(/\.\.\.(\{[\s\S]*?\}),\n\s*\.\.\.config/)
      expect(bootConfigMatch).not.toBeNull()
      const bootConfig = JSON.parse(bootConfigMatch![1]!)

      expect(bootConfig.security).toBeUndefined()
      expect(bootConfig.aspects).toBeDefined()
      expect(bootConfig.aspects.security).toEqual({
        strategy: "oauth",
        routes: { on: ["/dashboard", "/account"], except: ["/login"] },
        components: { on: ["x-user-menu"] },
      })
    })

    it("test_generate_code_marks_as_autogenerated", () => {
      const config: JustJSConfig = {
        justweb,
        security: { strategy: "oauth" },
      }

      const output = generateCodeWithStrategies(config, mockStrategies, justwebManifest)

      expect(output.code).toContain("Auto-generated")
      expect(output.code).toContain("do not edit")
    })

    it("test_generate_code_imports_application_layer", () => {
      const config: JustJSConfig = {
        justweb,
        security: { strategy: "oauth" },
      }

      const output = generateCodeWithStrategies(config, mockStrategies, justwebManifest)

      expect(output.code).toContain('import { justweb } from "@justweb/application"')
      expect(output.code).toContain('import type { BootConfig } from "@justweb/application"')
      expect(output.code).toContain('export async function boot(config?: Partial<BootConfig>)')
      expect(output.code).toContain('justweb.boot(')
    })

    it("test_generate_unknown_strategy_throws_error", () => {
      const config: JustJSConfig = {
        justweb,
        security: { strategy: "unknown" },
      }

      expect(() =>
        generateCodeWithStrategies(config, mockStrategies, justwebManifest)
      ).toThrow()
    })

    it("rejects floating generator versions", () => {
      const config: JustJSConfig = {
        justweb: { ...justweb, generator_version: "latest" as any },
      }
      expect(() => generateCodeWithStrategies(config, mockStrategies, justwebManifest)).toThrow(/exact version|pin/i)
    })

    it("rejects a manifest from a different generator revision", () => {
      const config: JustJSConfig = { justweb }
      expect(() => generateCodeWithStrategies(config, mockStrategies, {
        ...justwebManifest,
        generator: { ...justwebManifest.generator, revision: "b".repeat(40) },
      })).toThrow(/match|revision/i)
    })
  })
})
