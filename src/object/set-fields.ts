/**
 * Replaces selected properties, including their value types and modifiers.
 * All properties not included in `TFields` are left unchanged.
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
export type SetFields<TObject, TFields extends Partial<Record<keyof TObject, unknown>>> = Omit<
  TObject,
  keyof TFields
> &
  TFields;
