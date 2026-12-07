import type {
  Canvas,
  CanvasInstance,
  CanvasProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Canvas", () => {
  expectTypeOf<CanvasProps>().toBeObject();
  expectTypeOf<CanvasProps>().toEqualTypeOf<UniHelper.CanvasProps>();
  expectTypeOf<CanvasProps["type"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<Canvas>().not.toBeAny();
  expectTypeOf<Canvas>().toEqualTypeOf<UniHelper.Canvas>();

  expectTypeOf<CanvasInstance>().not.toBeAny();
  expectTypeOf<CanvasInstance>().toBeObject();
  expectTypeOf<CanvasInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<CanvasInstance>().toEqualTypeOf<UniHelper.CanvasInstance>();
});
