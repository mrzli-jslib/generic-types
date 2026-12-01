/**
 * Makes the selected properties required and excludes `undefined` from their
 * value types. All other properties are left unchanged.
 *
 * @example
 * ```ts
 * type User = {
 *   id?: string;
 *   name: string | undefined;
 *   age?: number;
 * };
 *
 * type IdentifiedUser = SetRequired<User, 'id' | 'name'>;
 * // {
 * //   id: string;
 * //   name: string;
 * //   age?: number;
 * // }
 * ```
 */
export type SetRequired<TObject, TKeys extends keyof TObject> = Omit<TObject, TKeys> & {
  [TKey in TKeys]-?: Exclude<TObject[TKey], undefined>;
};
