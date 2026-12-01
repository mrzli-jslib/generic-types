# Library rules

Rules for this library only. They add to `docs/conventions/shared/`, and
override it where they say so.

- `SetPropertyTypes` accepts a new key typed `never`, such as
  `SetPropertyTypes<User, { extra: never }>`, because `never` satisfies the
  constraint that rejects new keys. This is accepted on purpose: a caller who
  writes `never` explicitly gets what they asked for.
