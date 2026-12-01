import { describe, expectTypeOf, it } from 'vitest';

import type { StrictOmit } from '../../../src';

describe('strict-omit', () => {
  describe('StrictOmit', () => {
    it('removes the selected keys', () => {
      interface Input {
        id: number;
        name: string;
        note?: string;
      }

      type Actual = StrictOmit<Input, 'id' | 'note'>;

      expectTypeOf<Actual>().toEqualTypeOf<{ name: string }>();
    });

    it('keeps readonly and optional modifiers of the other properties', () => {
      interface Input {
        id: number;
        readonly name: string;
        note?: string;
        readonly tag?: string;
      }

      type Actual = StrictOmit<Input, 'id'>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        readonly name: string;
        note?: string;
        readonly tag?: string;
      }>();
    });

    it('leaves the object unchanged for never keys', () => {
      interface Input {
        readonly id: number;
        name?: string;
      }

      type Actual = StrictOmit<Input, never>;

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

      type Actual = StrictOmit<Input, 'known'>;

      expectTypeOf<Actual>().toEqualTypeOf<{
        [key: string]: number | string | undefined;
        other: number;
      }>();
    });

    it('returns one flat object type for an intersection', () => {
      type Input = { id: number } & { name: string; note?: string };

      type Actual = StrictOmit<Input, 'note'>;

      expectTypeOf<Actual>().toEqualTypeOf<{ id: number; name: string }>();
    });

    it('rejects a key that the object does not have', () => {
      interface Input {
        id: number;
        name: string;
      }

      // @ts-expect-error -- `extra` is not a key of `Input`.
      expectTypeOf<StrictOmit<Input, 'extra'>>().not.toBeNever();

      // @ts-expect-error -- `extra` is not a key of `Input`.
      expectTypeOf<StrictOmit<Input, 'name' | 'extra'>>().not.toBeNever();
    });

    it('applies to each member of a union', () => {
      type Input =
        | { kind: 'a'; common: number; aa?: number }
        | { kind: 'b'; common: number; bb?: string };

      type Actual = StrictOmit<Input, 'common'>;

      expectTypeOf<Actual>().toEqualTypeOf<
        { kind: 'a'; aa?: number } | { kind: 'b'; bb?: string }
      >();
    });

    it('rejects a key that is not common to all members of a union', () => {
      type Input = { kind: 'a'; aa: number } | { kind: 'b'; bb: string };

      // @ts-expect-error -- `aa` is not a key of every member of `Input`.
      expectTypeOf<StrictOmit<Input, 'aa'>>().not.toBeNever();
    });
  });
});
