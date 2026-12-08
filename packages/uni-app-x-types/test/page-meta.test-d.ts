import type {
  PageMeta,
  PageMetaInstance,
  PageMetaProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("PageMeta", () => {
  expectTypeOf<PageMetaProps>().toBeObject();
  expectTypeOf<PageMetaProps>().toEqualTypeOf<UniHelper.PageMetaProps>();
  expectTypeOf<PageMetaProps["backgroundTextStyle"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<PageMeta>().not.toBeAny();
  expectTypeOf<PageMeta>().toEqualTypeOf<UniHelper.PageMeta>();

  expectTypeOf<PageMetaInstance>().not.toBeAny();
  expectTypeOf<PageMetaInstance>().toBeObject();
  expectTypeOf<PageMetaInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<PageMetaInstance>().toEqualTypeOf<UniHelper.PageMetaInstance>();
});
