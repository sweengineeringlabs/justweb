import "../spi/bun-escapehtml/index.js"
import { justweb } from "@justweb/application"
import type { HtmlEscaper } from "../api/html-escaper.js"
import { DefaultHtmlEscaper } from "../core/html-escaper.js"
export type { HtmlEscaper } from "../api/html-escaper.js"

justweb.providers.register({ concern: "htmlEscaper", strategy: "core", factory: () => new DefaultHtmlEscaper() })

export function createHtmlEscaper(strategy: string): HtmlEscaper {
  const spec = justweb.providers.resolve("htmlEscaper", strategy)
  if (!spec) throw new Error(`Unknown HTML escaper strategy "${strategy}".`)
  return spec.factory() as HtmlEscaper
}

export function escapeHtml(text: string, strategy = "bun"): string {
  return createHtmlEscaper(strategy).escape(text)
}
