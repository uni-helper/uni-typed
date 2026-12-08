import type {
  DoubleTapGestureHandler,
  DoubleTapGestureHandlerInstance,
  DoubleTapGestureHandlerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("DoubleTapGestureHandler", () => {
  expectTypeOf<DoubleTapGestureHandlerProps>().toBeObject();
  expectTypeOf<DoubleTapGestureHandlerProps>().toEqualTypeOf<UniHelper.DoubleTapGestureHandlerProps>();
  expectTypeOf<DoubleTapGestureHandlerProps["tag"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<DoubleTapGestureHandler>().not.toBeAny();
  expectTypeOf<DoubleTapGestureHandler>().toEqualTypeOf<UniHelper.DoubleTapGestureHandler>();

  expectTypeOf<DoubleTapGestureHandlerInstance>().not.toBeAny();
  expectTypeOf<DoubleTapGestureHandlerInstance>().toBeObject();
  expectTypeOf<DoubleTapGestureHandlerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<DoubleTapGestureHandlerInstance>().toEqualTypeOf<UniHelper.DoubleTapGestureHandlerInstance>();
});
