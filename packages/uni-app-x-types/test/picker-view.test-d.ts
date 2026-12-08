import type {
  PickerView,
  PickerViewInstance,
  PickerViewProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("PickerView", () => {
  expectTypeOf<PickerViewProps>().toBeObject();
  expectTypeOf<PickerViewProps>().toEqualTypeOf<UniHelper.PickerViewProps>();
  expectTypeOf<PickerViewProps["name"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<PickerView>().not.toBeAny();
  expectTypeOf<PickerView>().toEqualTypeOf<UniHelper.PickerView>();

  expectTypeOf<PickerViewInstance>().not.toBeAny();
  expectTypeOf<PickerViewInstance>().toBeObject();
  expectTypeOf<PickerViewInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<PickerViewInstance>().toEqualTypeOf<UniHelper.PickerViewInstance>();
});
