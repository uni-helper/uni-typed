import type {
  RadioGroup,
  RadioGroupInstance,
  RadioGroupProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("RadioGroup", () => {
  expectTypeOf<RadioGroupProps>().toBeObject();
  expectTypeOf<RadioGroupProps>().toEqualTypeOf<UniHelper.RadioGroupProps>();
  expectTypeOf<RadioGroupProps["name"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<RadioGroup>().not.toBeAny();
  expectTypeOf<RadioGroup>().toEqualTypeOf<UniHelper.RadioGroup>();

  expectTypeOf<RadioGroupInstance>().not.toBeAny();
  expectTypeOf<RadioGroupInstance>().toBeObject();
  expectTypeOf<RadioGroupInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<RadioGroupInstance>().toEqualTypeOf<UniHelper.RadioGroupInstance>();
});
