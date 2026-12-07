import type {
  UniExpandableText,
  UniExpandableTextInstance,
  UniExpandableTextProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniExpandableText", () => {
  expectTypeOf<UniExpandableTextProps>().toBeObject();
  expectTypeOf<UniExpandableTextProps>().toEqualTypeOf<UniHelper.UniExpandableTextProps>();
  expectTypeOf<UniExpandableTextProps["text"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<UniExpandableText>().not.toBeAny();
  expectTypeOf<UniExpandableText>().toEqualTypeOf<UniHelper.UniExpandableText>();

  expectTypeOf<UniExpandableTextInstance>().not.toBeAny();
  expectTypeOf<UniExpandableTextInstance>().toBeObject();
  expectTypeOf<UniExpandableTextInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniExpandableTextInstance>().toEqualTypeOf<UniHelper.UniExpandableTextInstance>();
});
