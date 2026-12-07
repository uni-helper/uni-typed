import type {
  UniCombox,
  UniComboxInstance,
  UniComboxProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniCombox", () => {
  expectTypeOf<UniComboxProps>().toBeObject();
  expectTypeOf<UniComboxProps>().toEqualTypeOf<UniHelper.UniComboxProps>();
  expectTypeOf<UniComboxProps["options"]>().toEqualTypeOf<
    string[] | undefined
  >();

  expectTypeOf<UniCombox>().not.toBeAny();
  expectTypeOf<UniCombox>().toEqualTypeOf<UniHelper.UniCombox>();

  expectTypeOf<UniComboxInstance>().not.toBeAny();
  expectTypeOf<UniComboxInstance>().toBeObject();
  expectTypeOf<UniComboxInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniComboxInstance>().toEqualTypeOf<UniHelper.UniComboxInstance>();
});
