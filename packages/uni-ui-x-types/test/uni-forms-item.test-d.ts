import type {
  UniFormsItem,
  UniFormsItemInstance,
  UniFormsItemProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniFormsItem", () => {
  expectTypeOf<UniFormsItemProps>().toBeObject();
  expectTypeOf<UniFormsItemProps>().toEqualTypeOf<UniHelper.UniFormsItemProps>();
  expectTypeOf<UniFormsItemProps["required"]>().toEqualTypeOf<
    boolean | undefined
  >();

  expectTypeOf<UniFormsItem>().not.toBeAny();
  expectTypeOf<UniFormsItem>().toEqualTypeOf<UniHelper.UniFormsItem>();

  expectTypeOf<UniFormsItemInstance>().not.toBeAny();
  expectTypeOf<UniFormsItemInstance>().toBeObject();
  expectTypeOf<UniFormsItemInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniFormsItemInstance>().toEqualTypeOf<UniHelper.UniFormsItemInstance>();
});
