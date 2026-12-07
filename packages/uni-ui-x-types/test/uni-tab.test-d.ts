import type {
  UniTab,
  UniTabInstance,
  UniTabProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniTab", () => {
  expectTypeOf<UniTabProps>().toBeObject();
  expectTypeOf<UniTabProps>().toEqualTypeOf<UniHelper.UniTabProps>();
  expectTypeOf<UniTabProps["activeIndex"]>().toEqualTypeOf<
    number | undefined
  >();

  expectTypeOf<UniTab>().not.toBeAny();
  expectTypeOf<UniTab>().toEqualTypeOf<UniHelper.UniTab>();

  expectTypeOf<UniTabInstance>().not.toBeAny();
  expectTypeOf<UniTabInstance>().toBeObject();
  expectTypeOf<UniTabInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniTabInstance>().toEqualTypeOf<UniHelper.UniTabInstance>();
});
