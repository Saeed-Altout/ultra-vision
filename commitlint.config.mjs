/** Conventional Commits: https://www.conventionalcommits.org */
const config = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "build",
        "ci",
        "chore",
        "revert",
        "i18n",
        "seo",
      ],
    ],
    "subject-case": [0],
    "body-max-line-length": [0],
  },
};

export default config;
