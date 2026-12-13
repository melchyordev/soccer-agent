import { bindings, defineConfig, triggers } from "cf/config";

import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "soccer-agent",
    compatibilityDate: "2026-11-16",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint,
    observability: {
      enabled: true,
    },
    triggers: [
      triggers.scheduled({
        schedule: "0 15 * * 1",
      }),
    ],
    env: {
      AI: bindings.ai({}),
    },
  },
});
