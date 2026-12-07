import type {
  NestedScrollHeader,
  NestedScrollHeaderInstance,
  NestedScrollHeaderProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("NestedScrollHeader", () => {
  expectTypeOf<NestedScrollHeaderProps>().toBeObject();
  expectTypeOf<NestedScrollHeaderProps>().toEqualTypeOf<UniHelper.NestedScrollHeaderProps>();

  expectTypeOf<NestedScrollHeader>().not.toBeAny();
  expectTypeOf<NestedScrollHeader>().toEqualTypeOf<UniHelper.NestedScrollHeader>();

  expectTypeOf<NestedScrollHeaderInstance>().not.toBeAny();
  expectTypeOf<NestedScrollHeaderInstance>().toBeObject();
  expectTypeOf<NestedScrollHeaderInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<NestedScrollHeaderInstance>().toEqualTypeOf<UniHelper.NestedScrollHeaderInstance>();
});
