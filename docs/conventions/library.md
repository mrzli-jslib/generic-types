# Library rules

Rules for this library only. They add to `docs/conventions/shared/`, and
override it where they say so.

- The library has only types and no runtime code. Its `test` and `coverage`
  scripts run `vitest run` with `--passWithNoTests`, because it has no type
  tests yet. Remove the flag from both scripts, and this rule, once the
  library has type tests.
