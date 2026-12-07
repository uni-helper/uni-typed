import type {
  UniIndexBar,
  UniIndexBarInstance,
  UniIndexBarProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniIndexBar", () => {
  expectTypeOf<UniIndexBarProps>().toBeObject();
  expectTypeOf<UniIndexBarProps>().toEqualTypeOf<UniHelper.UniIndexBarProps>();
  expectTypeOf<UniIndexBarProps["indexs"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<UniIndexBar>().not.toBeAny();
  expectTypeOf<UniIndexBar>().toEqualTypeOf<UniHelper.UniIndexBar>();

  expectTypeOf<UniIndexBarInstance>().not.toBeAny();
  expectTypeOf<UniIndexBarInstance>().toBeObject();
  expectTypeOf<UniIndexBarInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniIndexBarInstance>().toEqualTypeOf<UniHelper.UniIndexBarInstance>();
});
