import type { JustWebAspect, AspectTarget } from "@justweb/application"
import type { FlagsProviderConfig } from "../api/api_provider.js"
import { NoopFlagsContext } from "../api/api_provider.js"

class DefaultFlagsAspect implements JustWebAspect {
  readonly concern = "flags" as const
  readonly strategy = "noop" as const

  context() { return new NoopFlagsContext() }
  weave(_target: AspectTarget): void {}
}

export class DefaultFlagsProvider {
  readonly concern = "flags" as const
  readonly strategy = "noop" as const
  factory(_config?: FlagsProviderConfig): DefaultFlagsAspect { return new DefaultFlagsAspect() }
}
