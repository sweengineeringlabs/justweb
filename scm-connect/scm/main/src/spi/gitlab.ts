import { justweb } from "@justweb/application";
import { createApiAdapter } from "@justweb/transport";
import { createFetchAdapter } from "@justweb/network";
import { DefaultScmConnectProvider } from "../core/default_scm_connect_provider.js";
import type { ScmProviderDescriptor } from "../core/default_scm_connect_provider.js";
import type { BearerTokenConfig } from "../api/provider.js";

export const GITLAB_PROVIDER: ScmProviderDescriptor = {
  strategy: "gitlab",
  name: "GitLab",
  url: "https://gitlab.com/api/v4/projects?membership=true",
  parse: (data) =>
    (data as Array<{ id: number; path_with_namespace: string; visibility: string }>).map((p) => ({
      id: String(p.id),
      name: p.path_with_namespace,
      status: p.visibility,
    })),
};

justweb.providers.register({
  concern: "scmConnect",
  strategy: "gitlab",
  factory: (config?: BearerTokenConfig) =>
    new DefaultScmConnectProvider(GITLAB_PROVIDER, config ?? { token: "" }, createApiAdapter(createFetchAdapter())),
});
