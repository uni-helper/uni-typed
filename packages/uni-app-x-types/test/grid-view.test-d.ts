import type {
  GridView,
  GridViewInstance,
  GridViewProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("GridView", () => {
  expectTypeOf<GridViewProps>().toBeObject();
  expectTypeOf<GridViewProps>().toEqualTypeOf<UniHelper.GridViewProps>();
  expectTypeOf<GridViewProps["type"]>().toEqualTypeOf<
    "aligned" | "masonry" | undefined
  >();

  expectTypeOf<GridView>().not.toBeAny();
  expectTypeOf<GridView>().toEqualTypeOf<UniHelper.GridView>();

  expectTypeOf<GridViewInstance>().not.toBeAny();
  expectTypeOf<GridViewInstance>().toBeObject();
  expectTypeOf<GridViewInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<GridViewInstance>().toEqualTypeOf<UniHelper.GridViewInstance>();
});
