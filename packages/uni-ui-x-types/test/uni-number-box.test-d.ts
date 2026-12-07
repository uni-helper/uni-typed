import type {
  UniNumberBox,
  UniNumberBoxInstance,
  UniNumberBoxProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniNumberBox", () => {
  expectTypeOf<UniNumberBoxProps>().toBeObject();
  expectTypeOf<UniNumberBoxProps>().toEqualTypeOf<UniHelper.UniNumberBoxProps>();
  expectTypeOf<UniNumberBoxProps["value"]>().toEqualTypeOf<
    number | undefined
  >();

  expectTypeOf<UniNumberBox>().not.toBeAny();
  expectTypeOf<UniNumberBox>().toEqualTypeOf<UniHelper.UniNumberBox>();

  expectTypeOf<UniNumberBoxInstance>().not.toBeAny();
  expectTypeOf<UniNumberBoxInstance>().toBeObject();
  expectTypeOf<UniNumberBoxInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniNumberBoxInstance>().toEqualTypeOf<UniHelper.UniNumberBoxInstance>();
});
