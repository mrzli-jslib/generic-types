import { describe, expectTypeOf, it } from 'vitest';

import type { Simplify } from '../../../src/object/simplify';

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
  });
});
