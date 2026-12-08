import type {
  StoreProduct,
  StoreProductInstance,
  StoreProductProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("StoreProduct", () => {
  expectTypeOf<StoreProductProps>().toBeObject();
  expectTypeOf<StoreProductProps>().toEqualTypeOf<UniHelper.StoreProductProps>();
  expectTypeOf<StoreProductProps["appid"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<StoreProduct>().not.toBeAny();
  expectTypeOf<StoreProduct>().toEqualTypeOf<UniHelper.StoreProduct>();

  expectTypeOf<StoreProductInstance>().not.toBeAny();
  expectTypeOf<StoreProductInstance>().toBeObject();
  expectTypeOf<StoreProductInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<StoreProductInstance>().toEqualTypeOf<UniHelper.StoreProductInstance>();
});
