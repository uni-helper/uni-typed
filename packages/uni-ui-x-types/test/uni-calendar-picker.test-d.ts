import type {
  UniCalendarPicker,
  UniCalendarPickerInstance,
  UniCalendarPickerProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniCalendarPicker", () => {
  expectTypeOf<UniCalendarPickerProps>().toBeObject();
  expectTypeOf<UniCalendarPickerProps>().toEqualTypeOf<UniHelper.UniCalendarPickerProps>();
  expectTypeOf<UniCalendarPickerProps["range"]>().toEqualTypeOf<
    boolean | undefined
  >();

  expectTypeOf<UniCalendarPicker>().not.toBeAny();
  expectTypeOf<UniCalendarPicker>().toEqualTypeOf<UniHelper.UniCalendarPicker>();

  expectTypeOf<UniCalendarPickerInstance>().not.toBeAny();
  expectTypeOf<UniCalendarPickerInstance>().toBeObject();
  expectTypeOf<UniCalendarPickerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniCalendarPickerInstance>().toEqualTypeOf<UniHelper.UniCalendarPickerInstance>();
});
