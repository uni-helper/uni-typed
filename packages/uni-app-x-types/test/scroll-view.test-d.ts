import type {
  ScrollView,
  ScrollViewInstance,
  ScrollViewProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("ScrollView", () => {
  expectTypeOf<ScrollViewProps>().toBeObject();
  expectTypeOf<ScrollViewProps>().toEqualTypeOf<UniHelper.ScrollViewProps>();
  expectTypeOf<ScrollViewProps["type"]>().toEqualTypeOf<"nested" | undefined>();

  expectTypeOf<ScrollView>().not.toBeAny();
  expectTypeOf<ScrollView>().toEqualTypeOf<UniHelper.ScrollView>();

  expectTypeOf<ScrollViewInstance>().not.toBeAny();
  expectTypeOf<ScrollViewInstance>().toBeObject();
  expectTypeOf<ScrollViewInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ScrollViewInstance>().toEqualTypeOf<UniHelper.ScrollViewInstance>();
});
