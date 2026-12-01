// Thin barrel - each real provider self-registers in its own file
// (justweb.providers.register({concern: "commsConnect", strategy, ...})).
// Mirrors @justweb/cloud-connect's / @justweb/scm-connect's spi/index.ts
// exactly.
import "./slack.js";
import "./discord.js";
import "./teams.js";
