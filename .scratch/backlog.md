# Backlog

Potential work, found by comparing the code with `docs/conventions/shared/`.

1. Add type tests, then remove `--passWithNoTests` from the `test` and `coverage` scripts and the matching rule in `docs/conventions/library.md`. Vitest's typecheck mode runs `test/*.test-d.ts` files with `expectTypeOf`:
   - `test/any-object.test-d.ts`: `AnyObject` accepts any string-keyed object, and its values are usable without narrowing.
   - `test/set-fields.test-d.ts`: `SetFields` replaces value types and modifiers, and keeps the other properties.
   - `test/set-required.test-d.ts`: `SetRequired` requires the keys, drops `undefined` from their values, and keeps the other properties.
2. `AnyObject` uses `any` on purpose, which the shared conventions do not cover. Record the reason in `docs/conventions/library.md`, or replace `any` with `unknown` if the "usable without narrowing" behavior is not needed.
