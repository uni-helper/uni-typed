import type {
  UniDataPickerView,
  UniDataPickerViewInstance,
  UniDataPickerViewProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniDataPickerView", () => {
  expectTypeOf<UniDataPickerViewProps>().toBeObject();
  expectTypeOf<UniDataPickerViewProps>().toEqualTypeOf<UniHelper.UniDataPickerViewProps>();
  expectTypeOf<UniDataPickerViewProps["inDataPicker"]>().toEqualTypeOf<
    boolean | undefined
  >();

  expectTypeOf<UniDataPickerView>().not.toBeAny();
  expectTypeOf<UniDataPickerView>().toEqualTypeOf<UniHelper.UniDataPickerView>();

  expectTypeOf<UniDataPickerViewInstance>().not.toBeAny();
  expectTypeOf<UniDataPickerViewInstance>().toBeObject();
  expectTypeOf<UniDataPickerViewInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniDataPickerViewInstance>().toEqualTypeOf<UniHelper.UniDataPickerViewInstance>();
});
