import type {
  RichText,
  RichTextInstance,
  RichTextProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("RichText", () => {
  expectTypeOf<RichTextProps>().toBeObject();
  expectTypeOf<RichTextProps>().toEqualTypeOf<UniHelper.RichTextProps>();
  expectTypeOf<RichTextProps["selectable"]>().toEqualTypeOf<
    boolean | undefined
  >();

  expectTypeOf<RichText>().not.toBeAny();
  expectTypeOf<RichText>().toEqualTypeOf<UniHelper.RichText>();

  expectTypeOf<RichTextInstance>().not.toBeAny();
  expectTypeOf<RichTextInstance>().toBeObject();
  expectTypeOf<RichTextInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<RichTextInstance>().toEqualTypeOf<UniHelper.RichTextInstance>();
});
