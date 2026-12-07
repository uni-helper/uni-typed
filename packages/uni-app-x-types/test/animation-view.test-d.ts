import type {
  AnimationView,
  AnimationViewInstance,
  AnimationViewProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("AnimationView", () => {
  expectTypeOf<AnimationViewProps>().toBeObject();
  expectTypeOf<AnimationViewProps>().toEqualTypeOf<UniHelper.AnimationViewProps>();
  expectTypeOf<AnimationViewProps["path"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<AnimationView>().not.toBeAny();
  expectTypeOf<AnimationView>().toEqualTypeOf<UniHelper.AnimationView>();

  expectTypeOf<AnimationViewInstance>().not.toBeAny();
  expectTypeOf<AnimationViewInstance>().toBeObject();
  expectTypeOf<AnimationViewInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<AnimationViewInstance>().toEqualTypeOf<UniHelper.AnimationViewInstance>();
});
