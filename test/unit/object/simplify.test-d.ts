import { describe, expectTypeOf, it } from 'vitest';

import type { Simplify } from '../../../src';

describe('simplify', () => {
  describe('Simplify', () => {
    it('flattens an intersection and keeps modifiers and index signatures', () => {
      interface First {
        [key: string]: number | string | undefined;
        readonly id: number;
      }

      interface Second {
        name?: string;
      }

      type Actual = Simplify<First & Second>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        [key: string]: number | string | undefined;
        readonly id: number;
        name?: string;
      }>();
    });

    it('leaves a plain object unchanged', () => {
      interface Input {
        readonly id: number;
        name?: string;
      }

      type Actual = Simplify<Input>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        readonly id: number;
        name?: string;
      }>();
    });

    it('applies to each member of a union', () => {
      type Input = ({ kind: 'a' } & { aa?: number }) | ({ kind: 'b' } & { readonly bb: string });

      type Actual = Simplify<Input>;

      expectTypeOf<Actual>().toEqualTypeOf<
        { kind: 'a'; aa?: number } | { kind: 'b'; readonly bb: string }
      >();
    });
  });
});
