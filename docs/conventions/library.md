# Library rules

Rules for this library only. They add to `docs/conventions/shared/`, and
override it where they say so.

- The library has only types and no runtime code. Its `test` script runs
  `vitest run --passWithNoTests`, because it has no type tests yet. This
  overrides the template's `vitest run`. Remove the flag, and this rule, once
  the library has type tests.
