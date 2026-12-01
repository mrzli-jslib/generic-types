/**
 * Represents an object with string keys and values of any type.
 *
 * Useful when the object's shape is not known in advance and its values should
 * be usable without type narrowing.
 *
 * Any object type is assignable to it, interfaces included, and so are arrays
 * and functions.
 */
export type AnyObject = Record<string, any>;
