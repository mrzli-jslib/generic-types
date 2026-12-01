import type { Simplify } from './simplify';

/**
 * Makes the selected properties required and excludes `undefined` from their
 * value types. All other properties, including index signatures, are left
 * unchanged. On a union of object types, it applies to each member, and the
 * keys must be common to all members.
 *
 * A value of type `unknown` or `any` stays as it is, because `undefined`
 * cannot be removed from it.
 *
 * @template TObject - The object type to change.
 * @template TKeys - The keys to make required. A key that is not a key of
 * `TObject` is a compile error.
 *
 * @example
 * ```ts
 * interface User {
 *   id?: string;
 *   name: string | undefined;
 *   age?: number;
 * }
 *
 * type IdentifiedUser = SetRequired<User, 'id' | 'name'>;
 * // {
 * //   id: string;
 * //   name: string;
 * //   age?: number;
 * // }
 * ```
 */
export type SetRequired<TObject, TKeys extends keyof TObject> = TObject extends unknown
  ? Simplify<
      {
        [TKey in keyof TObject as TKey extends TKeys ? never : TKey]: TObject[TKey];
      } & {
        [TKey in keyof TObject as TKey extends TKeys ? TKey : never]-?: Exclude<
          TObject[TKey],
          undefined
        >;
      }
    >
  : never;
