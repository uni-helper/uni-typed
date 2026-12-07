import type {
  UniTabItem,
  UniTabItemInstance,
  UniTabItemProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniTabItem", () => {
  expectTypeOf<UniTabItemProps>().toBeObject();
  expectTypeOf<UniTabItemProps>().toEqualTypeOf<UniHelper.UniTabItemProps>();
  expectTypeOf<UniTabItemProps["badgeText"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<UniTabItem>().not.toBeAny();
  expectTypeOf<UniTabItem>().toEqualTypeOf<UniHelper.UniTabItem>();

  expectTypeOf<UniTabItemInstance>().not.toBeAny();
  expectTypeOf<UniTabItemInstance>().toBeObject();
  expectTypeOf<UniTabItemInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniTabItemInstance>().toEqualTypeOf<UniHelper.UniTabItemInstance>();
});
