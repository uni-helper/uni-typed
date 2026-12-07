import type {
  Picker,
  PickerInstance,
  PickerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Picker", () => {
  expectTypeOf<PickerProps>().toBeObject();
  expectTypeOf<PickerProps>().toEqualTypeOf<UniHelper.PickerProps>();
  expectTypeOf<PickerProps["disabled"]>().toEqualTypeOf<boolean | undefined>();

  expectTypeOf<Picker>().not.toBeAny();
  expectTypeOf<Picker>().toEqualTypeOf<UniHelper.Picker>();

  expectTypeOf<PickerInstance>().not.toBeAny();
  expectTypeOf<PickerInstance>().toBeObject();
  expectTypeOf<PickerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<PickerInstance>().toEqualTypeOf<UniHelper.PickerInstance>();
});
