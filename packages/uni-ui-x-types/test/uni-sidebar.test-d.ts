import type {
  UniSidebar,
  UniSidebarInstance,
  UniSidebarProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniSidebar", () => {
  expectTypeOf<UniSidebarProps>().toBeObject();
  expectTypeOf<UniSidebarProps>().toEqualTypeOf<UniHelper.UniSidebarProps>();
  expectTypeOf<UniSidebarProps["list"]>().toEqualTypeOf<string[] | undefined>();

  expectTypeOf<UniSidebar>().not.toBeAny();
  expectTypeOf<UniSidebar>().toEqualTypeOf<UniHelper.UniSidebar>();

  expectTypeOf<UniSidebarInstance>().not.toBeAny();
  expectTypeOf<UniSidebarInstance>().toBeObject();
  expectTypeOf<UniSidebarInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniSidebarInstance>().toEqualTypeOf<UniHelper.UniSidebarInstance>();
});
