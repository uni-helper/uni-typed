import type {
  HorizontalDragGestureHandler,
  HorizontalDragGestureHandlerInstance,
  HorizontalDragGestureHandlerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("HorizontalDragGestureHandler", () => {
  expectTypeOf<HorizontalDragGestureHandlerProps>().toBeObject();
  expectTypeOf<HorizontalDragGestureHandlerProps>().toEqualTypeOf<UniHelper.HorizontalDragGestureHandlerProps>();
  expectTypeOf<HorizontalDragGestureHandlerProps["tag"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<HorizontalDragGestureHandler>().not.toBeAny();
  expectTypeOf<HorizontalDragGestureHandler>().toEqualTypeOf<UniHelper.HorizontalDragGestureHandler>();

  expectTypeOf<HorizontalDragGestureHandlerInstance>().not.toBeAny();
  expectTypeOf<HorizontalDragGestureHandlerInstance>().toBeObject();
  expectTypeOf<HorizontalDragGestureHandlerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<HorizontalDragGestureHandlerInstance>().toEqualTypeOf<UniHelper.HorizontalDragGestureHandlerInstance>();
});
