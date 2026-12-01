/**
 * Flattens an intersection of object types into a single object type. Keeps
 * the properties' modifiers and the index signatures.
 *
 * Internal to the library and not part of its public API.
 */
export type Simplify<TObject> = { [TKey in keyof TObject]: TObject[TKey] };
