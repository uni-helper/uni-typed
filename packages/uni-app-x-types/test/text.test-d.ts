import type {
  Text,
  TextInstance,
  TextProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Text", () => {
  expectTypeOf<TextProps>().toBeObject();
  expectTypeOf<TextProps>().toEqualTypeOf<UniHelper.TextProps>();
  expectTypeOf<TextProps["selectable"]>().toEqualTypeOf<boolean | undefined>();

  expectTypeOf<Text>().not.toBeAny();
  expectTypeOf<Text>().toEqualTypeOf<UniHelper.Text>();

  expectTypeOf<TextInstance>().not.toBeAny();
  expectTypeOf<TextInstance>().toBeObject();
  expectTypeOf<TextInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<TextInstance>().toEqualTypeOf<UniHelper.TextInstance>();
});
