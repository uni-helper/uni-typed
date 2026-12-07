import type {
  StickySection,
  StickySectionInstance,
  StickySectionProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("StickySection", () => {
  expectTypeOf<StickySectionProps>().toBeObject();
  expectTypeOf<StickySectionProps>().toEqualTypeOf<UniHelper.StickySectionProps>();
  expectTypeOf<StickySectionProps["pushPinnedHeader"]>().toEqualTypeOf<
    boolean | undefined
  >();

  expectTypeOf<StickySection>().not.toBeAny();
  expectTypeOf<StickySection>().toEqualTypeOf<UniHelper.StickySection>();

  expectTypeOf<StickySectionInstance>().not.toBeAny();
  expectTypeOf<StickySectionInstance>().toBeObject();
  expectTypeOf<StickySectionInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<StickySectionInstance>().toEqualTypeOf<UniHelper.StickySectionInstance>();
});
