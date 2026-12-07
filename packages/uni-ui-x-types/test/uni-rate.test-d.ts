import type {
  UniRate,
  UniRateInstance,
  UniRateProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniRate", () => {
  expectTypeOf<UniRateProps>().toBeObject();
  expectTypeOf<UniRateProps>().toEqualTypeOf<UniHelper.UniRateProps>();
  expectTypeOf<UniRateProps["value"]>().toEqualTypeOf<number | undefined>();

  expectTypeOf<UniRate>().not.toBeAny();
  expectTypeOf<UniRate>().toEqualTypeOf<UniHelper.UniRate>();

  expectTypeOf<UniRateInstance>().not.toBeAny();
  expectTypeOf<UniRateInstance>().toBeObject();
  expectTypeOf<UniRateInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniRateInstance>().toEqualTypeOf<UniHelper.UniRateInstance>();
});
