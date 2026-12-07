import type {
  Button,
  ButtonInstance,
  ButtonProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Button", () => {
  expectTypeOf<ButtonProps>().toBeObject();
  expectTypeOf<ButtonProps>().toEqualTypeOf<UniHelper.ButtonProps>();
  expectTypeOf<ButtonProps["disabled"]>().toEqualTypeOf<boolean | undefined>();

  expectTypeOf<Button>().not.toBeAny();
  expectTypeOf<Button>().toEqualTypeOf<UniHelper.Button>();

  expectTypeOf<ButtonInstance>().not.toBeAny();
  expectTypeOf<ButtonInstance>().toBeObject();
  expectTypeOf<ButtonInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ButtonInstance>().toEqualTypeOf<UniHelper.ButtonInstance>();
});
