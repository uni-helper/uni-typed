import type {
  CheckboxGroup,
  CheckboxGroupInstance,
  CheckboxGroupProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("CheckboxGroup", () => {
  expectTypeOf<CheckboxGroupProps>().toBeObject();
  expectTypeOf<CheckboxGroupProps>().toEqualTypeOf<UniHelper.CheckboxGroupProps>();
  expectTypeOf<CheckboxGroupProps["name"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<CheckboxGroup>().not.toBeAny();
  expectTypeOf<CheckboxGroup>().toEqualTypeOf<UniHelper.CheckboxGroup>();

  expectTypeOf<CheckboxGroupInstance>().not.toBeAny();
  expectTypeOf<CheckboxGroupInstance>().toBeObject();
  expectTypeOf<CheckboxGroupInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<CheckboxGroupInstance>().toEqualTypeOf<UniHelper.CheckboxGroupInstance>();
});
