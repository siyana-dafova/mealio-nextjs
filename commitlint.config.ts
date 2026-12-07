import type { UserConfig } from "@commitlint/types";

const config: UserConfig = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // --- Allowed types ---
    "type-enum": [
      2,
      "always",
      [
        "feat",     // new feature
        "fix",      // bug fix
        "docs",     // documentation only
        "style",    // formatting, missing semicolons, etc. (no code change)
        "refactor", // code change that neither fixes a bug nor adds a feature
        "perf",     // performance improvement
        "test",     // adding or updating tests
        "build",    // build system or external dependencies
        "ci",       // CI/CD configuration
        "chore",    // maintenance tasks
        "revert",   // reverts a previous commit
        "config",   // project configuration (eslint, tailwind, next.config, etc.)
      ],
    ],

    // --- Length limits ---
    "header-max-length": [2, "always", 150],
    "header-min-length": [2, "always", 10],
    "body-max-line-length": [1, "always", 200],

    // --- Structure ---
    "type-empty": [2, "never"],
    "subject-empty": [2, "never"],
    "type-case": [2, "always", "lower-case"],
    "subject-full-stop": [2, "never", "."],
  },
};

export default config;
