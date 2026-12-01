# Generic types

Reusable generic TypeScript types. The library has only types and no runtime code.

## Usage

```ts
import type {
  AnyObject,
  SetFields,
  SetRequired,
  Simplify,
  StrictOmit,
} from '@mrzli-jslib/generic-types';
```

## API

#### `AnyObject`

An object with string keys and values of any type. Use it when the shape of the object is not known in advance and its values should be usable without type narrowing. Any object type is assignable to it, interfaces included, and so are arrays and functions.

```ts
const config: AnyObject = { name: 'app', retries: 3 };
const retries: number = config.retries;
```

#### `SetFields<TObject, TFields>`

Replaces the selected properties of `TObject`, including their value types and modifiers. It replaces properties only: every key of `TFields` must be a key of `TObject`. The properties not listed in `TFields`, including index signatures, stay unchanged. On a union of object types, it applies to each member, and the keys must be common to all members.

```ts
interface User {
  id: number;
  readonly name: string;
  active: boolean;
}

type StoredUser = SetFields<User, { readonly id: string; name?: string }>;
// {
//   readonly id: string;
//   name?: string;
//   active: boolean;
// }
```

#### `SetRequired<TObject, TKeys>`

Makes the properties `TKeys` of `TObject` required and removes `undefined` from their value types. The other properties, including index signatures, stay unchanged. On a union of object types, it applies to each member, and the keys must be common to all members. A value of type `unknown` or `any` stays as it is, because `undefined` cannot be removed from it.

```ts
interface User {
  id?: string;
  name: string | undefined;
  age?: number;
}

type IdentifiedUser = SetRequired<User, 'id' | 'name'>;
// {
//   id: string;
//   name: string;
//   age?: number;
// }
```

#### `Simplify<TObject>`

Flattens an intersection of object types into a single object type. It keeps the modifiers of the properties and the index signatures.

```ts
type Flat = Simplify<{ readonly id: number } & { name?: string }>;
// {
//   readonly id: number;
//   name?: string;
// }
```

#### `StrictOmit<TObject, TKeys>`

Removes the properties `TKeys` from `TObject`. It works like `Omit`, but every key of `TKeys` must be a key of `TObject`, so a misspelled key is a compile error. The other properties, including their modifiers and index signatures, stay unchanged. The result is one flat object type. On a union of object types, it applies to each member, and the keys must be common to all members.

```ts
interface User {
  readonly id: string;
  name: string;
  age?: number;
}

type NewUser = StrictOmit<User, 'id'>;
// {
//   name: string;
//   age?: number;
// }

type Invalid = StrictOmit<User, 'email'>; // compile error: not a key of `User`
```

## License

MIT. See [LICENSE](LICENSE).
