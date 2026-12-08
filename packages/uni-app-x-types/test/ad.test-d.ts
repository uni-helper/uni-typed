import type { Ad, AdInstance, AdProps } from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Ad", () => {
  expectTypeOf<AdProps>().toBeObject();
  expectTypeOf<AdProps>().toEqualTypeOf<UniHelper.AdProps>();
  expectTypeOf<AdProps["adpid"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<Ad>().not.toBeAny();
  expectTypeOf<Ad>().toEqualTypeOf<UniHelper.Ad>();

  expectTypeOf<AdInstance>().not.toBeAny();
  expectTypeOf<AdInstance>().toBeObject();
  expectTypeOf<AdInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<AdInstance>().toEqualTypeOf<UniHelper.AdInstance>();
});
