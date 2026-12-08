import type {
  NavigationBar,
  NavigationBarInstance,
  NavigationBarProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("NavigationBar", () => {
  expectTypeOf<NavigationBarProps>().toBeObject();
  expectTypeOf<NavigationBarProps>().toEqualTypeOf<UniHelper.NavigationBarProps>();
  expectTypeOf<NavigationBarProps["title"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<NavigationBar>().not.toBeAny();
  expectTypeOf<NavigationBar>().toEqualTypeOf<UniHelper.NavigationBar>();

  expectTypeOf<NavigationBarInstance>().not.toBeAny();
  expectTypeOf<NavigationBarInstance>().toBeObject();
  expectTypeOf<NavigationBarInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<NavigationBarInstance>().toEqualTypeOf<UniHelper.NavigationBarInstance>();
});
