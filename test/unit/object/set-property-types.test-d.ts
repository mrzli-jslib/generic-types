import { describe, expectTypeOf, it } from 'vitest';

import type { SetPropertyTypes } from '../../../src';

describe('set-property-types', () => {
  describe('SetPropertyTypes', () => {
    it('replaces the value types and modifiers of the properties', () => {
      interface Input {
        id: number;
        readonly name: string;
        active?: boolean;
        note?: string;
      }

      type Actual = SetPropertyTypes<
        Input,
        { readonly id: string; name?: string; active: boolean }
      >;

      expectTypeOf<Actual>().toEqualTypeOf<{
        readonly id: string;
        name?: string;
        active: boolean;
        note?: string;
      }>();
    });

    it('leaves the object unchanged without properties', () => {
      interface Input {
        readonly id: number;
        name?: string;
      }

      type Actual = SetPropertyTypes<Input, {}>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        readonly id: number;
        name?: string;
      }>();
    });

    it('keeps the index signature and the other known properties', () => {
      interface Input {
        [key: string]: number | string | undefined;
        known?: number;
        other: number;
      }

      type Actual = SetPropertyTypes<Input, { known: string }>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        [key: string]: number | string | undefined;
        known: string;
        other: number;
      }>();
    });

    it('rejects a property that the object does not have', () => {
      interface Input {
        id: number;
      }

      // @ts-expect-error -- `extra` is not a property of `Input`.
      expectTypeOf<SetPropertyTypes<Input, { id: string; extra: number }>>().not.toBeNever();

      // @ts-expect-error -- `extra` is not a property of `Input`.
      expectTypeOf<SetPropertyTypes<Input, { extra?: number }>>().not.toBeNever();
    });

    it('applies to each member of a union', () => {
      type Input = { kind: 'a'; aa?: number } | { kind: 'b'; bb?: string };

      type Actual = SetPropertyTypes<Input, { readonly kind: 'c' }>;

      expectTypeOf<Actual>().toEqualTypeOf<
        { readonly kind: 'c'; aa?: number } | { readonly kind: 'c'; bb?: string }
      >();
    });
  });
});
