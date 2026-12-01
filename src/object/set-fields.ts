import type { Simplify } from './simplify';

/**
 * Replaces selected properties, including their value types and modifiers.
 * All properties not included in `TFields`, including index signatures, are
 * left unchanged. On a union of object types, it applies to each member.
 *
 * @example
 * ```ts
 * type User = {
 *   id: number;
 *   readonly name: string;
 *   active: boolean;
 * };
 *
 * type EditableUser = SetFields<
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
  TFields extends Partial<Record<keyof TObject, unknown>>,
> = TObject extends unknown
  ? Simplify<
      {
        [TKey in keyof TObject as TKey extends keyof TFields ? never : TKey]: TObject[TKey];
      } & TFields
    >
  : never;
