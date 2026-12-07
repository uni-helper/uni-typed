import type {
  UniCollapseItem,
  UniCollapseItemInstance,
  UniCollapseItemProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniCollapseItem", () => {
  expectTypeOf<UniCollapseItemProps>().toBeObject();
  expectTypeOf<UniCollapseItemProps>().toEqualTypeOf<UniHelper.UniCollapseItemProps>();
  expectTypeOf<UniCollapseItemProps["title"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<UniCollapseItem>().not.toBeAny();
  expectTypeOf<UniCollapseItem>().toEqualTypeOf<UniHelper.UniCollapseItem>();

  expectTypeOf<UniCollapseItemInstance>().not.toBeAny();
  expectTypeOf<UniCollapseItemInstance>().toBeObject();
  expectTypeOf<UniCollapseItemInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniCollapseItemInstance>().toEqualTypeOf<UniHelper.UniCollapseItemInstance>();
});
