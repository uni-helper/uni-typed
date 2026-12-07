import type {
  UniForms,
  UniFormsInstance,
  UniFormsProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniForms", () => {
  expectTypeOf<UniFormsProps>().toBeObject();
  expectTypeOf<UniFormsProps>().toEqualTypeOf<UniHelper.UniFormsProps>();
  expectTypeOf<UniFormsProps["errShowType"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<UniForms>().not.toBeAny();
  expectTypeOf<UniForms>().toEqualTypeOf<UniHelper.UniForms>();

  expectTypeOf<UniFormsInstance>().not.toBeAny();
  expectTypeOf<UniFormsInstance>().toBeObject();
  expectTypeOf<UniFormsInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniFormsInstance>().toEqualTypeOf<UniHelper.UniFormsInstance>();
});
