import type { UserConfig } from "vite-plus";

import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins } from "vite-plus";

import { basePath } from "./src/app-path.ts";

const outputPatterns = ["dist/**", "coverage/**"];
const testPatterns = ["src/**/*.test.{ts,tsx}"];

type LintOptions = NonNullable<UserConfig["lint"]>;

const lintPlugins = [
  "eslint",
  "typescript",
  "unicorn",
  "oxc",
  "react",
  "jsx-a11y",
] satisfies LintOptions["plugins"];

const lint = {
  plugins: lintPlugins,
  categories: { correctness: "error", suspicious: "error", perf: "warn" },
  ignorePatterns: outputPatterns,
  jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
  rules: {
    "react/react-in-jsx-scope": "off",
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { allowConstantExport: true }],
    "vite-plus/prefer-vite-plus-imports": "error",
  },
  options: { reportUnusedDisableDirectives: "error", typeAware: true, typeCheck: true },
  overrides: [{ files: testPatterns, plugins: [...lintPlugins, "vitest"], env: { vitest: true } }],
} satisfies LintOptions;

const fmt = {
  ignorePatterns: outputPatterns,
  sortImports: {
    customGroups: [{ groupName: "project-alias", elementNamePattern: ["@/**"] }],
    groups: [
      "type-import",
      ["value-builtin", "value-external"],
      "project-alias",
      ["value-parent", "value-sibling", "value-index"],
      "unknown",
    ],
  },
  sortTailwindcss: { functions: ["clsx", "cn", "cva"], stylesheet: "src/index.css" },
} satisfies NonNullable<UserConfig["fmt"]>;

export default defineConfig({
  base: basePath,
  fmt,
  lint,
  test: { include: testPatterns },
  resolve: { tsconfigPaths: true },
  // Loaded lazily so formatting and linting don't start the build plugins.
  plugins: lazyPlugins(() => [react(), babel({ presets: [reactCompilerPreset()] }), tailwindcss()]),
});
