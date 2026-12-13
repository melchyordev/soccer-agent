import { defineConfig } from "oxfmt";

export default defineConfig({
  sortImports: true,
  sortPackageJson: {
    sortScripts: true,
  },
  ignorePatterns: [".cloudflare/types/index.d.ts"],
});
