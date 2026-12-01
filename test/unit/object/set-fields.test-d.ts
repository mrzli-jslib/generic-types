import { describe, expectTypeOf, it } from 'vitest';

import type { SetFields } from '../../../src';

describe('set-fields', () => {
  describe('SetFields', () => {
    it('replaces the value types and modifiers of the fields', () => {
      interface Input {
        id: number;
        readonly name: string;
        active?: boolean;
        note?: string;
      }

      type Actual = SetFields<Input, { readonly id: string; name?: string; active: boolean }>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        readonly id: string;
        name?: string;
        active: boolean;
        note?: string;
      }>();
    });

    it('leaves the object unchanged without fields', () => {
      interface Input {
        readonly id: number;
        name?: string;
      }

      type Actual = SetFields<Input, {}>;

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

      type Actual = SetFields<Input, { known: string }>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        [key: string]: number | string | undefined;
        known: string;
        other: number;
      }>();
    });

    it('rejects a field that the object does not have', () => {
      interface Input {
        id: number;
      }

      // @ts-expect-error -- `extra` is not a property of `Input`.
      expectTypeOf<SetFields<Input, { id: string; extra: number }>>().not.toBeNever();

      // @ts-expect-error -- `extra` is not a property of `Input`.
      expectTypeOf<SetFields<Input, { extra?: number }>>().not.toBeNever();
    });

    it('applies to each member of a union', () => {
      type Input = { kind: 'a'; aa?: number } | { kind: 'b'; bb?: string };

      type Actual = SetFields<Input, { readonly kind: 'c' }>;

      expectTypeOf<Actual>().toEqualTypeOf<
        { readonly kind: 'c'; aa?: number } | { readonly kind: 'c'; bb?: string }
      >();
    });
  });
});
