import type {
  Loading,
  LoadingInstance,
  LoadingProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Loading", () => {
  expectTypeOf<LoadingProps>().toBeObject();
  expectTypeOf<LoadingProps>().toEqualTypeOf<UniHelper.LoadingProps>();
  expectTypeOf<LoadingProps["paused"]>().toEqualTypeOf<boolean | undefined>();

  expectTypeOf<Loading>().not.toBeAny();
  expectTypeOf<Loading>().toEqualTypeOf<UniHelper.Loading>();

  expectTypeOf<LoadingInstance>().not.toBeAny();
  expectTypeOf<LoadingInstance>().toBeObject();
  expectTypeOf<LoadingInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<LoadingInstance>().toEqualTypeOf<UniHelper.LoadingInstance>();
});
