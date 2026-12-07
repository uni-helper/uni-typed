import type {
  UniDataCheckbox,
  UniDataCheckboxInstance,
  UniDataCheckboxProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniDataCheckbox", () => {
  expectTypeOf<UniDataCheckboxProps>().toBeObject();
  expectTypeOf<UniDataCheckboxProps>().toEqualTypeOf<UniHelper.UniDataCheckboxProps>();
  expectTypeOf<UniDataCheckboxProps["collection"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<UniDataCheckbox>().not.toBeAny();
  expectTypeOf<UniDataCheckbox>().toEqualTypeOf<UniHelper.UniDataCheckbox>();

  expectTypeOf<UniDataCheckboxInstance>().not.toBeAny();
  expectTypeOf<UniDataCheckboxInstance>().toBeObject();
  expectTypeOf<UniDataCheckboxInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniDataCheckboxInstance>().toEqualTypeOf<UniHelper.UniDataCheckboxInstance>();
});
