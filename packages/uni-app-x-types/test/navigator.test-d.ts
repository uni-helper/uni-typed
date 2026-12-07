import type {
  Navigator,
  NavigatorInstance,
  NavigatorProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Navigator", () => {
  expectTypeOf<NavigatorProps>().toBeObject();
  expectTypeOf<NavigatorProps>().toEqualTypeOf<UniHelper.NavigatorProps>();
  expectTypeOf<NavigatorProps["target"]>().toEqualTypeOf<
    "self" | "miniProgram" | undefined
  >();

  expectTypeOf<Navigator>().not.toBeAny();
  expectTypeOf<Navigator>().toEqualTypeOf<UniHelper.Navigator>();

  expectTypeOf<NavigatorInstance>().not.toBeAny();
  expectTypeOf<NavigatorInstance>().toBeObject();
  expectTypeOf<NavigatorInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<NavigatorInstance>().toEqualTypeOf<UniHelper.NavigatorInstance>();
});
