import type {
  StickyHeader,
  StickyHeaderInstance,
  StickyHeaderProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("StickyHeader", () => {
  expectTypeOf<StickyHeaderProps>().toBeObject();
  expectTypeOf<StickyHeaderProps>().toEqualTypeOf<UniHelper.StickyHeaderProps>();
  expectTypeOf<StickyHeaderProps["padding"]>().toEqualTypeOf<
    number[] | undefined
  >();

  expectTypeOf<StickyHeader>().not.toBeAny();
  expectTypeOf<StickyHeader>().toEqualTypeOf<UniHelper.StickyHeader>();

  expectTypeOf<StickyHeaderInstance>().not.toBeAny();
  expectTypeOf<StickyHeaderInstance>().toBeObject();
  expectTypeOf<StickyHeaderInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<StickyHeaderInstance>().toEqualTypeOf<UniHelper.StickyHeaderInstance>();
});
