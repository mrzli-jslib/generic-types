# Library rules

Rules for this library only. They add to `docs/conventions/shared/`, and
override it where they say so.

- `AnyObject` uses `any` on purpose: it is `Record<string, any>`. With
  `unknown`, as in `Record<string, unknown>`, a value whose type is an
  interface is not assignable to it, because an interface has no implicit
  index signature. With `any`, interfaces are assignable, and the values are
  usable without narrowing.
- `SetFields` accepts a new key typed `never`, such as
  `SetFields<User, { extra: never }>`, because `never` satisfies the
  constraint that rejects new keys. This is accepted on purpose: a caller who
  writes `never` explicitly gets what they asked for, and closing the gap
  would make the error for ordinary new keys less clear.
