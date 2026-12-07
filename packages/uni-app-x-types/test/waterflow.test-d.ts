import type {
  Waterflow,
  WaterflowInstance,
  WaterflowProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Waterflow", () => {
  expectTypeOf<WaterflowProps>().toBeObject();
  expectTypeOf<WaterflowProps>().toEqualTypeOf<UniHelper.WaterflowProps>();
  expectTypeOf<WaterflowProps["associativeContainer"]>().toEqualTypeOf<
    "nested-scroll-view" | undefined
  >();

  expectTypeOf<Waterflow>().not.toBeAny();
  expectTypeOf<Waterflow>().toEqualTypeOf<UniHelper.Waterflow>();

  expectTypeOf<WaterflowInstance>().not.toBeAny();
  expectTypeOf<WaterflowInstance>().toBeObject();
  expectTypeOf<WaterflowInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<WaterflowInstance>().toEqualTypeOf<UniHelper.WaterflowInstance>();
});
