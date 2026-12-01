import type { JustWebAspect, AspectTarget } from "@justweb/application"
import type { ObservabilityProviderConfig } from "../api/api_provider.js"
import { NoopObserverContext } from "../api/api_provider.js"

class DefaultObservabilityAspect implements JustWebAspect {
  readonly concern = "observability" as const
  readonly strategy = "noop" as const

  context() { return new NoopObserverContext() }
  weave(_target: AspectTarget): void {}
}

export class DefaultObservabilityProvider {
  readonly concern = "observability" as const
  readonly strategy = "noop" as const
  factory(_config?: ObservabilityProviderConfig): DefaultObservabilityAspect { return new DefaultObservabilityAspect() }
}
