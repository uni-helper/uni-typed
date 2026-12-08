import type {
  MovableArea,
  MovableAreaInstance,
  MovableAreaProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("MovableArea", () => {
  expectTypeOf<MovableAreaProps>().toBeObject();
  expectTypeOf<MovableAreaProps>().toEqualTypeOf<UniHelper.MovableAreaProps>();
  expectTypeOf<MovableAreaProps["scaleArea"]>().toEqualTypeOf<
    boolean | undefined
  >();

  expectTypeOf<MovableArea>().not.toBeAny();
  expectTypeOf<MovableArea>().toEqualTypeOf<UniHelper.MovableArea>();

  expectTypeOf<MovableAreaInstance>().not.toBeAny();
  expectTypeOf<MovableAreaInstance>().toBeObject();
  expectTypeOf<MovableAreaInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<MovableAreaInstance>().toEqualTypeOf<UniHelper.MovableAreaInstance>();
});
