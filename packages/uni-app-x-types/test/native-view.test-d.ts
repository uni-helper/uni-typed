import type {
  NativeView,
  NativeViewInstance,
  NativeViewProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("NativeView", () => {
  expectTypeOf<NativeViewProps>().toBeObject();
  expectTypeOf<NativeViewProps>().toEqualTypeOf<UniHelper.NativeViewProps>();

  expectTypeOf<NativeView>().not.toBeAny();
  expectTypeOf<NativeView>().toEqualTypeOf<UniHelper.NativeView>();

  expectTypeOf<NativeViewInstance>().not.toBeAny();
  expectTypeOf<NativeViewInstance>().toBeObject();
  expectTypeOf<NativeViewInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<NativeViewInstance>().toEqualTypeOf<UniHelper.NativeViewInstance>();
});
