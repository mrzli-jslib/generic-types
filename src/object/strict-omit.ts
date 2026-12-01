import type { Simplify } from './simplify';

/**
 * Removes the selected properties. Like `Omit`, but every key in `TKeys` must
 * be a key of `TObject`, so a misspelled key is a compile error. All other
 * properties, including their modifiers and index signatures, are left
 * unchanged. The result is one flat object type. On a union of object types,
 * it applies to each member, and the keys must be common to all members.
 *
 * @template TObject - The object type to remove properties from.
 * @template TKeys - The keys to remove. A key that is not a key of `TObject` is a
 * compile error.
 *
 * @example
 * ```ts
 * interface User {
 *   readonly id: string;
 *   name: string;
 *   age?: number;
 * }
 *
 * type NewUser = StrictOmit<User, 'id'>;
 * // {
 * //   name: string;
 * //   age?: number;
 * // }
 *
 * type Invalid = StrictOmit<User, 'email'>; // compile error: not a key of `User`
 * ```
 */
export type StrictOmit<TObject, TKeys extends keyof TObject> = TObject extends unknown
  ? Simplify<{
      [TKey in keyof TObject as TKey extends TKeys ? never : TKey]: TObject[TKey];
    }>
  : never;
