// Runs @justweb/vite's codegen against justweb.config.toml, producing
// src/core/app.gen.ts. See justjs#37 - this proves the vite-plugin ->
// generated-app.ts -> JustJS.boot() pipeline actually runs end to end.
import { runCodegen } from '@justweb/vite'

await runCodegen()
