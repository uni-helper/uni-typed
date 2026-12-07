import type {
  UniDataPicker,
  UniDataPickerInstance,
  UniDataPickerProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniDataPicker", () => {
  expectTypeOf<UniDataPickerProps>().toBeObject();
  expectTypeOf<UniDataPickerProps>().toEqualTypeOf<UniHelper.UniDataPickerProps>();
  expectTypeOf<UniDataPickerProps["placeholder"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<UniDataPicker>().not.toBeAny();
  expectTypeOf<UniDataPicker>().toEqualTypeOf<UniHelper.UniDataPicker>();

  expectTypeOf<UniDataPickerInstance>().not.toBeAny();
  expectTypeOf<UniDataPickerInstance>().toBeObject();
  expectTypeOf<UniDataPickerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniDataPickerInstance>().toEqualTypeOf<UniHelper.UniDataPickerInstance>();
});
