import type {
  Textarea,
  TextareaInstance,
  TextareaProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Textarea", () => {
  expectTypeOf<TextareaProps>().toBeObject();
  expectTypeOf<TextareaProps>().toEqualTypeOf<UniHelper.TextareaProps>();
  expectTypeOf<TextareaProps["name"]>().toEqualTypeOf<string | undefined>();
  expectTypeOf<TextareaProps["maxlength"]>().toEqualTypeOf<
    string | number | undefined
  >();

  expectTypeOf<Textarea>().not.toBeAny();
  expectTypeOf<Textarea>().toEqualTypeOf<UniHelper.Textarea>();

  expectTypeOf<TextareaInstance>().not.toBeAny();
  expectTypeOf<TextareaInstance>().toBeObject();
  expectTypeOf<TextareaInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<TextareaInstance>().toEqualTypeOf<UniHelper.TextareaInstance>();
});
