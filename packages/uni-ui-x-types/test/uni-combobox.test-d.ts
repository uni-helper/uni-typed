import type {
  UniCombobox,
  UniComboboxInstance,
  UniComboboxProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniCombobox", () => {
  expectTypeOf<UniComboboxProps>().toBeObject();
  expectTypeOf<UniComboboxProps>().toEqualTypeOf<UniHelper.UniComboboxProps>();
  expectTypeOf<UniComboboxProps["options"]>().toEqualTypeOf<
    string[] | undefined
  >();

  expectTypeOf<UniCombobox>().not.toBeAny();
  expectTypeOf<UniCombobox>().toEqualTypeOf<UniHelper.UniCombobox>();

  expectTypeOf<UniComboboxInstance>().not.toBeAny();
  expectTypeOf<UniComboboxInstance>().toBeObject();
  expectTypeOf<UniComboboxInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniComboboxInstance>().toEqualTypeOf<UniHelper.UniComboboxInstance>();
});
