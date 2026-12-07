import type {
  UniFilePicker,
  UniFilePickerInstance,
  UniFilePickerProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniFilePicker", () => {
  expectTypeOf<UniFilePickerProps>().toBeObject();
  expectTypeOf<UniFilePickerProps>().toEqualTypeOf<UniHelper.UniFilePickerProps>();
  expectTypeOf<UniFilePickerProps["returnType"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<UniFilePicker>().not.toBeAny();
  expectTypeOf<UniFilePicker>().toEqualTypeOf<UniHelper.UniFilePicker>();

  expectTypeOf<UniFilePickerInstance>().not.toBeAny();
  expectTypeOf<UniFilePickerInstance>().toBeObject();
  expectTypeOf<UniFilePickerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniFilePickerInstance>().toEqualTypeOf<UniHelper.UniFilePickerInstance>();
});
