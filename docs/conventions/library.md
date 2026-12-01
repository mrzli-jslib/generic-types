# Library rules

Rules for this library only. They add to `docs/conventions/shared/`, and
override it where they say so.

- `AnyObject` uses `any` on purpose: it is `Record<string, any>`. With
  `unknown`, as in `Record<string, unknown>`, a value whose type is an
  interface is not assignable to it, because an interface has no implicit
  index signature. With `any`, interfaces are assignable, and the values are
  usable without narrowing.
