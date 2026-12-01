import type { Simplify } from './simplify';

/**
 * Replaces selected properties, including their value types and modifiers.
 * It replaces properties only: every key of `TTypes` must be a key of
 * `TObject`. All properties not included in `TTypes`, including index
 * signatures, are left unchanged. On a union of object types, it applies to
 * each member, and the keys must be common to all members.
 *
 * @template TObject - The object type to change.
 * @template TTypes - The replacement properties. A key that is not a key of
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
 * type StoredUser = SetPropertyTypes<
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
export type SetPropertyTypes<
  TObject,
  TTypes extends Record<Exclude<keyof TTypes, keyof TObject>, never>,
> = TObject extends unknown
  ? Simplify<
      {
        [TKey in keyof TObject as TKey extends keyof TTypes ? never : TKey]: TObject[TKey];
      } & TTypes
    >
  : never;
