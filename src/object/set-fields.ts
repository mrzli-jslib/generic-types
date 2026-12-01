import type { Simplify } from './simplify';

/**
 * Replaces selected properties, including their value types and modifiers.
 * It replaces properties only: every key of `TFields` must be a key of
 * `TObject`. All properties not included in `TFields`, including index
 * signatures, are left unchanged. On a union of object types, it applies to
 * each member, and the keys must be common to all members.
 *
 * @template TObject - The object type to change.
 * @template TFields - The replacement properties. A key that is not a key of
 * `TObject` is a compile error.
 *
 * @example
 * ```ts
 * interface User {
 *   id: number;
 *   readonly name: string;
 *   active: boolean;
 * }
 *
 * type StoredUser = SetFields<
 *   User,
 *   {
 *     readonly id: string;
 *     name?: string;
 *   }
 * >;
 * // {
 * //   readonly id: string;
 * //   name?: string;
 * //   active: boolean;
 * // }
 * ```
 */
export type SetFields<
  TObject,
  TFields extends Record<Exclude<keyof TFields, keyof TObject>, never>,
> = TObject extends unknown
  ? Simplify<
      {
        [TKey in keyof TObject as TKey extends keyof TFields ? never : TKey]: TObject[TKey];
      } & TFields
    >
  : never;
