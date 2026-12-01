/**
 * Flattens an intersection of object types into a single object type. Keeps
 * the properties' modifiers and the index signatures. It makes no property
 * required or optional and rejects nothing at compile time.
 *
 * @template TObject - The object type to flatten, usually an intersection.
 *
 * @example
 * ```ts
 * type Flat = Simplify<{ readonly id: number } & { name?: string }>;
 * // {
 * //   readonly id: number;
 * //   name?: string;
 * // }
 * ```
 */
export type Simplify<TObject> = { [TKey in keyof TObject]: TObject[TKey] };
