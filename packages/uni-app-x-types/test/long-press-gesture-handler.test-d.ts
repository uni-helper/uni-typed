import type {
  LongPressGestureHandler,
  LongPressGestureHandlerInstance,
  LongPressGestureHandlerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("LongPressGestureHandler", () => {
  expectTypeOf<LongPressGestureHandlerProps>().toBeObject();
  expectTypeOf<LongPressGestureHandlerProps>().toEqualTypeOf<UniHelper.LongPressGestureHandlerProps>();
  expectTypeOf<LongPressGestureHandlerProps["tag"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<LongPressGestureHandler>().not.toBeAny();
  expectTypeOf<LongPressGestureHandler>().toEqualTypeOf<UniHelper.LongPressGestureHandler>();

  expectTypeOf<LongPressGestureHandlerInstance>().not.toBeAny();
  expectTypeOf<LongPressGestureHandlerInstance>().toBeObject();
  expectTypeOf<LongPressGestureHandlerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<LongPressGestureHandlerInstance>().toEqualTypeOf<UniHelper.LongPressGestureHandlerInstance>();
});
