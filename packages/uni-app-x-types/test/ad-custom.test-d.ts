import type {
  AdCustom,
  AdCustomInstance,
  AdCustomProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("AdCustom", () => {
  expectTypeOf<AdCustomProps>().toBeObject();
  expectTypeOf<AdCustomProps>().toEqualTypeOf<UniHelper.AdCustomProps>();
  expectTypeOf<AdCustomProps["unitId"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<AdCustom>().not.toBeAny();
  expectTypeOf<AdCustom>().toEqualTypeOf<UniHelper.AdCustom>();

  expectTypeOf<AdCustomInstance>().not.toBeAny();
  expectTypeOf<AdCustomInstance>().toBeObject();
  expectTypeOf<AdCustomInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<AdCustomInstance>().toEqualTypeOf<UniHelper.AdCustomInstance>();
});
