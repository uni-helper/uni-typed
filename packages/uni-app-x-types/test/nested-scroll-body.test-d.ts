import type {
  NestedScrollBody,
  NestedScrollBodyInstance,
  NestedScrollBodyProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("NestedScrollBody", () => {
  expectTypeOf<NestedScrollBodyProps>().toBeObject();
  expectTypeOf<NestedScrollBodyProps>().toEqualTypeOf<UniHelper.NestedScrollBodyProps>();

  expectTypeOf<NestedScrollBody>().not.toBeAny();
  expectTypeOf<NestedScrollBody>().toEqualTypeOf<UniHelper.NestedScrollBody>();

  expectTypeOf<NestedScrollBodyInstance>().not.toBeAny();
  expectTypeOf<NestedScrollBodyInstance>().toBeObject();
  expectTypeOf<NestedScrollBodyInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<NestedScrollBodyInstance>().toEqualTypeOf<UniHelper.NestedScrollBodyInstance>();
});
