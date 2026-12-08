import type {
  PanGestureHandler,
  PanGestureHandlerInstance,
  PanGestureHandlerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("PanGestureHandler", () => {
  expectTypeOf<PanGestureHandlerProps>().toBeObject();
  expectTypeOf<PanGestureHandlerProps>().toEqualTypeOf<UniHelper.PanGestureHandlerProps>();
  expectTypeOf<PanGestureHandlerProps["tag"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<PanGestureHandler>().not.toBeAny();
  expectTypeOf<PanGestureHandler>().toEqualTypeOf<UniHelper.PanGestureHandler>();

  expectTypeOf<PanGestureHandlerInstance>().not.toBeAny();
  expectTypeOf<PanGestureHandlerInstance>().toBeObject();
  expectTypeOf<PanGestureHandlerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<PanGestureHandlerInstance>().toEqualTypeOf<UniHelper.PanGestureHandlerInstance>();
});
