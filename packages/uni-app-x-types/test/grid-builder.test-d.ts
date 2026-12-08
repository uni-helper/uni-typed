import type {
  GridBuilder,
  GridBuilderInstance,
  GridBuilderProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("GridBuilder", () => {
  expectTypeOf<GridBuilderProps>().toBeObject();
  expectTypeOf<GridBuilderProps>().toEqualTypeOf<UniHelper.GridBuilderProps>();
  expectTypeOf<GridBuilderProps["padding"]>().toEqualTypeOf<
    number[] | undefined
  >();

  expectTypeOf<GridBuilder>().not.toBeAny();
  expectTypeOf<GridBuilder>().toEqualTypeOf<UniHelper.GridBuilder>();

  expectTypeOf<GridBuilderInstance>().not.toBeAny();
  expectTypeOf<GridBuilderInstance>().toBeObject();
  expectTypeOf<GridBuilderInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<GridBuilderInstance>().toEqualTypeOf<UniHelper.GridBuilderInstance>();
});
