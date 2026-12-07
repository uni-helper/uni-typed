import type {
  UniTimeFormat,
  UniTimeFormatInstance,
  UniTimeFormatProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniTimeFormat", () => {
  expectTypeOf<UniTimeFormatProps>().toBeObject();
  expectTypeOf<UniTimeFormatProps>().toEqualTypeOf<UniHelper.UniTimeFormatProps>();
  expectTypeOf<UniTimeFormatProps["timestamp"]>().toEqualTypeOf<
    number | undefined
  >();

  expectTypeOf<UniTimeFormat>().not.toBeAny();
  expectTypeOf<UniTimeFormat>().toEqualTypeOf<UniHelper.UniTimeFormat>();

  expectTypeOf<UniTimeFormatInstance>().not.toBeAny();
  expectTypeOf<UniTimeFormatInstance>().toBeObject();
  expectTypeOf<UniTimeFormatInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniTimeFormatInstance>().toEqualTypeOf<UniHelper.UniTimeFormatInstance>();
});
