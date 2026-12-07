import type {
  Checkbox,
  CheckboxInstance,
  CheckboxProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Checkbox", () => {
  expectTypeOf<CheckboxProps>().toBeObject();
  expectTypeOf<CheckboxProps>().toEqualTypeOf<UniHelper.CheckboxProps>();
  expectTypeOf<CheckboxProps["disabled"]>().toEqualTypeOf<
    boolean | undefined
  >();

  expectTypeOf<Checkbox>().not.toBeAny();
  expectTypeOf<Checkbox>().toEqualTypeOf<UniHelper.Checkbox>();

  expectTypeOf<CheckboxInstance>().not.toBeAny();
  expectTypeOf<CheckboxInstance>().toBeObject();
  expectTypeOf<CheckboxInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<CheckboxInstance>().toEqualTypeOf<UniHelper.CheckboxInstance>();
});
