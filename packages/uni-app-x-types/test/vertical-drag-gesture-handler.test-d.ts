import type {
  VerticalDragGestureHandler,
  VerticalDragGestureHandlerInstance,
  VerticalDragGestureHandlerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("VerticalDragGestureHandler", () => {
  expectTypeOf<VerticalDragGestureHandlerProps>().toBeObject();
  expectTypeOf<VerticalDragGestureHandlerProps>().toEqualTypeOf<UniHelper.VerticalDragGestureHandlerProps>();
  expectTypeOf<VerticalDragGestureHandlerProps["tag"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<VerticalDragGestureHandler>().not.toBeAny();
  expectTypeOf<VerticalDragGestureHandler>().toEqualTypeOf<UniHelper.VerticalDragGestureHandler>();

  expectTypeOf<VerticalDragGestureHandlerInstance>().not.toBeAny();
  expectTypeOf<VerticalDragGestureHandlerInstance>().toBeObject();
  expectTypeOf<VerticalDragGestureHandlerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<VerticalDragGestureHandlerInstance>().toEqualTypeOf<UniHelper.VerticalDragGestureHandlerInstance>();
});
