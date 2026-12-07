import type {
  ListView,
  ListViewInstance,
  ListViewProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("ListView", () => {
  expectTypeOf<ListViewProps>().toBeObject();
  expectTypeOf<ListViewProps>().toEqualTypeOf<UniHelper.ListViewProps>();
  expectTypeOf<ListViewProps["direction"]>().toEqualTypeOf<
    "none" | "horizontal" | "vertical" | undefined
  >();

  expectTypeOf<ListView>().not.toBeAny();
  expectTypeOf<ListView>().toEqualTypeOf<UniHelper.ListView>();

  expectTypeOf<ListViewInstance>().not.toBeAny();
  expectTypeOf<ListViewInstance>().toBeObject();
  expectTypeOf<ListViewInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ListViewInstance>().toEqualTypeOf<UniHelper.ListViewInstance>();
});
