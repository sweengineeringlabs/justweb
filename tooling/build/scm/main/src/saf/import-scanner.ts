import "../spi/bun-transpiler/index.js"
import { justweb } from "@justweb/application"
import type { ImportScanner } from "../api/import-scanner.js"
import { DefaultImportScanner } from "../core/import-scanner.js"
export type { ImportScanner } from "../api/import-scanner.js"

justweb.providers.register({ concern: "importScanner", strategy: "core", factory: () => new DefaultImportScanner() })

export function createImportScanner(strategy: string): ImportScanner {
  const spec = justweb.providers.resolve("importScanner", strategy)
  if (!spec) throw new Error(`Unknown import scanner strategy "${strategy}".`)
  return spec.factory() as ImportScanner
}
