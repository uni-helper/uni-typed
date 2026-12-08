import type {
  ScaleGestureHandler,
  ScaleGestureHandlerInstance,
  ScaleGestureHandlerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("ScaleGestureHandler", () => {
  expectTypeOf<ScaleGestureHandlerProps>().toBeObject();
  expectTypeOf<ScaleGestureHandlerProps>().toEqualTypeOf<UniHelper.ScaleGestureHandlerProps>();
  expectTypeOf<ScaleGestureHandlerProps["tag"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<ScaleGestureHandler>().not.toBeAny();
  expectTypeOf<ScaleGestureHandler>().toEqualTypeOf<UniHelper.ScaleGestureHandler>();

  expectTypeOf<ScaleGestureHandlerInstance>().not.toBeAny();
  expectTypeOf<ScaleGestureHandlerInstance>().toBeObject();
  expectTypeOf<ScaleGestureHandlerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ScaleGestureHandlerInstance>().toEqualTypeOf<UniHelper.ScaleGestureHandlerInstance>();
});
