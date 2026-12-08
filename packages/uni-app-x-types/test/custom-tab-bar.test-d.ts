import type {
  CustomTabBar,
  CustomTabBarInstance,
  CustomTabBarProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("CustomTabBar", () => {
  expectTypeOf<CustomTabBarProps>().toBeObject();
  expectTypeOf<CustomTabBarProps>().toEqualTypeOf<UniHelper.CustomTabBarProps>();
  expectTypeOf<CustomTabBarProps["direction"]>().toEqualTypeOf<
    "horizontal" | "vertical" | undefined
  >();

  expectTypeOf<CustomTabBar>().not.toBeAny();
  expectTypeOf<CustomTabBar>().toEqualTypeOf<UniHelper.CustomTabBar>();

  expectTypeOf<CustomTabBarInstance>().not.toBeAny();
  expectTypeOf<CustomTabBarInstance>().toBeObject();
  expectTypeOf<CustomTabBarInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<CustomTabBarInstance>().toEqualTypeOf<UniHelper.CustomTabBarInstance>();
});
