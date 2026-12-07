import type {
  FunctionalPageNavigator,
  FunctionalPageNavigatorInstance,
  FunctionalPageNavigatorProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("FunctionalPageNavigator", () => {
  expectTypeOf<FunctionalPageNavigatorProps>().toBeObject();
  expectTypeOf<FunctionalPageNavigatorProps>().toEqualTypeOf<UniHelper.FunctionalPageNavigatorProps>();

  expectTypeOf<FunctionalPageNavigator>().not.toBeAny();
  expectTypeOf<FunctionalPageNavigator>().toEqualTypeOf<UniHelper.FunctionalPageNavigator>();

  expectTypeOf<FunctionalPageNavigatorInstance>().not.toBeAny();
  expectTypeOf<FunctionalPageNavigatorInstance>().toBeObject();
  expectTypeOf<FunctionalPageNavigatorInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<FunctionalPageNavigatorInstance>().toEqualTypeOf<UniHelper.FunctionalPageNavigatorInstance>();
});
