import type {
  UniTabBar,
  UniTabBarInstance,
  UniTabBarProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniTabBar", () => {
  expectTypeOf<UniTabBarProps>().toBeObject();
  expectTypeOf<UniTabBarProps>().toEqualTypeOf<UniHelper.UniTabBarProps>();

  expectTypeOf<UniTabBar>().not.toBeAny();
  expectTypeOf<UniTabBar>().toEqualTypeOf<UniHelper.UniTabBar>();

  expectTypeOf<UniTabBarInstance>().not.toBeAny();
  expectTypeOf<UniTabBarInstance>().toBeObject();
  expectTypeOf<UniTabBarInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniTabBarInstance>().toEqualTypeOf<UniHelper.UniTabBarInstance>();
});
