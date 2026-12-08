import type {
  TapGestureHandler,
  TapGestureHandlerInstance,
  TapGestureHandlerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("TapGestureHandler", () => {
  expectTypeOf<TapGestureHandlerProps>().toBeObject();
  expectTypeOf<TapGestureHandlerProps>().toEqualTypeOf<UniHelper.TapGestureHandlerProps>();
  expectTypeOf<TapGestureHandlerProps["tag"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<TapGestureHandler>().not.toBeAny();
  expectTypeOf<TapGestureHandler>().toEqualTypeOf<UniHelper.TapGestureHandler>();

  expectTypeOf<TapGestureHandlerInstance>().not.toBeAny();
  expectTypeOf<TapGestureHandlerInstance>().toBeObject();
  expectTypeOf<TapGestureHandlerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<TapGestureHandlerInstance>().toEqualTypeOf<UniHelper.TapGestureHandlerInstance>();
});
