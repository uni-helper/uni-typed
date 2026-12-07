import type {
  Progress,
  ProgressInstance,
  ProgressProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Progress", () => {
  expectTypeOf<ProgressProps>().toBeObject();
  expectTypeOf<ProgressProps>().toEqualTypeOf<UniHelper.ProgressProps>();
  expectTypeOf<ProgressProps["duration"]>().toEqualTypeOf<number | undefined>();

  expectTypeOf<Progress>().not.toBeAny();
  expectTypeOf<Progress>().toEqualTypeOf<UniHelper.Progress>();

  expectTypeOf<ProgressInstance>().not.toBeAny();
  expectTypeOf<ProgressInstance>().toBeObject();
  expectTypeOf<ProgressInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ProgressInstance>().toEqualTypeOf<UniHelper.ProgressInstance>();
});
