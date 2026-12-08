import type {
  ForcePressGestureHandler,
  ForcePressGestureHandlerInstance,
  ForcePressGestureHandlerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("ForcePressGestureHandler", () => {
  expectTypeOf<ForcePressGestureHandlerProps>().toBeObject();
  expectTypeOf<ForcePressGestureHandlerProps>().toEqualTypeOf<UniHelper.ForcePressGestureHandlerProps>();
  expectTypeOf<ForcePressGestureHandlerProps["tag"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<ForcePressGestureHandler>().not.toBeAny();
  expectTypeOf<ForcePressGestureHandler>().toEqualTypeOf<UniHelper.ForcePressGestureHandler>();

  expectTypeOf<ForcePressGestureHandlerInstance>().not.toBeAny();
  expectTypeOf<ForcePressGestureHandlerInstance>().toBeObject();
  expectTypeOf<ForcePressGestureHandlerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ForcePressGestureHandlerInstance>().toEqualTypeOf<UniHelper.ForcePressGestureHandlerInstance>();
});
