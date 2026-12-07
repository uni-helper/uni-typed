import type {
  UniRefreshBox,
  UniRefreshBoxInstance,
  UniRefreshBoxProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniRefreshBox", () => {
  expectTypeOf<UniRefreshBoxProps>().toBeObject();
  expectTypeOf<UniRefreshBoxProps>().toEqualTypeOf<UniHelper.UniRefreshBoxProps>();
  expectTypeOf<UniRefreshBoxProps["pullingDistance"]>().toEqualTypeOf<
    number | undefined
  >();

  expectTypeOf<UniRefreshBox>().not.toBeAny();
  expectTypeOf<UniRefreshBox>().toEqualTypeOf<UniHelper.UniRefreshBox>();

  expectTypeOf<UniRefreshBoxInstance>().not.toBeAny();
  expectTypeOf<UniRefreshBoxInstance>().toBeObject();
  expectTypeOf<UniRefreshBoxInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniRefreshBoxInstance>().toEqualTypeOf<UniHelper.UniRefreshBoxInstance>();
});
