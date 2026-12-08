import type {
  MovableView,
  MovableViewInstance,
  MovableViewProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("MovableView", () => {
  expectTypeOf<MovableViewProps>().toBeObject();
  expectTypeOf<MovableViewProps>().toEqualTypeOf<UniHelper.MovableViewProps>();
  expectTypeOf<MovableViewProps["direction"]>().toEqualTypeOf<
    "all" | "vertical" | "horizontal" | "none" | undefined
  >();

  expectTypeOf<MovableView>().not.toBeAny();
  expectTypeOf<MovableView>().toEqualTypeOf<UniHelper.MovableView>();

  expectTypeOf<MovableViewInstance>().not.toBeAny();
  expectTypeOf<MovableViewInstance>().toBeObject();
  expectTypeOf<MovableViewInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<MovableViewInstance>().toEqualTypeOf<UniHelper.MovableViewInstance>();
});
