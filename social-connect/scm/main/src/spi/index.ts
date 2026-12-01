// Thin barrel - each real provider self-registers in its own file
// (justweb.providers.register({concern: "socialConnect", strategy, ...})).
// Mirrors @justweb/cloud-connect's / @justweb/scm-connect's /
// @justweb/comms-connect's spi/index.ts exactly.
import "./mastodon.js";
import "./bluesky.js";
import "./reddit.js";
import "./testsocial.js";
import "./test_dashboard_analytics.js";
