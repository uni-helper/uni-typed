import type {
  UniCollapse,
  UniCollapseInstance,
  UniCollapseProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniCollapse", () => {
  expectTypeOf<UniCollapseProps>().toBeObject();
  expectTypeOf<UniCollapseProps>().toEqualTypeOf<UniHelper.UniCollapseProps>();
  expectTypeOf<UniCollapseProps["accordion"]>().toEqualTypeOf<
    boolean | undefined
  >();

  expectTypeOf<UniCollapse>().not.toBeAny();
  expectTypeOf<UniCollapse>().toEqualTypeOf<UniHelper.UniCollapse>();

  expectTypeOf<UniCollapseInstance>().not.toBeAny();
  expectTypeOf<UniCollapseInstance>().toBeObject();
  expectTypeOf<UniCollapseInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniCollapseInstance>().toEqualTypeOf<UniHelper.UniCollapseInstance>();
});
