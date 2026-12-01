import { describe, expectTypeOf, it } from 'vitest';

import type { SetRequired } from '../../../src';

describe('set-required', () => {
  describe('SetRequired', () => {
    it('makes the keys required and removes undefined from their values', () => {
      interface Input {
        id?: string;
        name: string | undefined;
        age?: number;
      }

      type Actual = SetRequired<Input, 'id' | 'name'>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        id: string;
        name: string;
        age?: number;
      }>();
    });

    it('keeps readonly on the selected and the other properties', () => {
      interface Input {
        readonly id?: string;
        readonly name?: string;
      }

      type Actual = SetRequired<Input, 'id'>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        readonly id: string;
        readonly name?: string;
      }>();
    });

    it('leaves the object unchanged for never keys', () => {
      interface Input {
        readonly id?: string;
        name: string | undefined;
      }

      type Actual = SetRequired<Input, never>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        readonly id?: string;
        name: string | undefined;
      }>();
    });

    it('keeps the index signature and the other known properties', () => {
      interface Input {
        [key: string]: number | undefined;
        known?: number;
        other: number;
      }

      type Actual = SetRequired<Input, 'known'>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        [key: string]: number | undefined;
        known: number;
        other: number;
      }>();
    });

    it('leaves unknown and any values as they are', () => {
      interface Input {
        first?: unknown;
        second?: any;
      }

      type Actual = SetRequired<Input, 'first' | 'second'>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        first: unknown;
        second: any;
      }>();
    });

    it('applies to each member of a union', () => {
      type Input = { kind?: 'a'; aa?: number } | { kind?: 'b'; bb?: string };

      type Actual = SetRequired<Input, 'kind'>;

      expectTypeOf<Actual>().toEqualTypeOf<
        { kind: 'a'; aa?: number } | { kind: 'b'; bb?: string }
      >();
    });
  });
});
