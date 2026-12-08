import type {
  Input,
  InputInstance,
  InputProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Input", () => {
  expectTypeOf<InputProps>().toBeObject();
  expectTypeOf<InputProps>().toEqualTypeOf<UniHelper.InputProps>();
  expectTypeOf<InputProps["name"]>().toEqualTypeOf<string | undefined>();
  expectTypeOf<InputProps["adjustPosition"]>().toEqualTypeOf<
    boolean | undefined
  >();
  expectTypeOf<InputProps["maxlength"]>().toEqualTypeOf<
    string | number | undefined
  >();

  expectTypeOf<Input>().not.toBeAny();
  expectTypeOf<Input>().toEqualTypeOf<UniHelper.Input>();

  expectTypeOf<InputInstance>().not.toBeAny();
  expectTypeOf<InputInstance>().toBeObject();
  expectTypeOf<InputInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<InputInstance>().toEqualTypeOf<UniHelper.InputInstance>();
});
