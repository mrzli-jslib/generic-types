import { describe, expectTypeOf, it } from 'vitest';

import type { AnyObject } from '../../../src';

describe('any-object', () => {
  describe('AnyObject', () => {
    it('accepts an object type and an interface', () => {
      interface Config {
        name: string;
        retries: number;
      }

      expectTypeOf<{ name: string; retries: number }>().toExtend<AnyObject>();
      expectTypeOf<Config>().toExtend<AnyObject>();
    });

    it('accepts arrays and functions', () => {
      expectTypeOf<readonly number[]>().toExtend<AnyObject>();
      expectTypeOf<() => void>().toExtend<AnyObject>();
    });

    it('rejects primitives', () => {
      expectTypeOf<string>().not.toExtend<AnyObject>();
      expectTypeOf<number>().not.toExtend<AnyObject>();
      expectTypeOf<undefined>().not.toExtend<AnyObject>();
    });

    it('gives values usable without narrowing', () => {
      expectTypeOf<AnyObject['retries']>().toBeAny();
    });
  });
});
