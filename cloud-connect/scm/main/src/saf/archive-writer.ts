import { DefaultArchiveWriter } from "../core/tar_writer.js";
import { justweb } from "@justweb/application";
import type { ArchiveWriter } from "../api/archive-writer.js";
export type { ArchiveWriter } from "../api/archive-writer.js";

justweb.providers.register({ concern: "archiveWriter", strategy: "core", factory: () => new DefaultArchiveWriter() });

export function createArchiveWriter(strategy: string): ArchiveWriter {
  const spec = justweb.providers.resolve("archiveWriter", strategy);
  if (!spec) throw new Error(`Unknown archive writer strategy "${strategy}".`);
  return spec.factory() as ArchiveWriter;
}
