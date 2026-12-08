import type {
  StoreHome,
  StoreHomeInstance,
  StoreHomeProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("StoreHome", () => {
  expectTypeOf<StoreHomeProps>().toBeObject();
  expectTypeOf<StoreHomeProps>().toEqualTypeOf<UniHelper.StoreHomeProps>();
  expectTypeOf<StoreHomeProps["appid"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<StoreHome>().not.toBeAny();
  expectTypeOf<StoreHome>().toEqualTypeOf<UniHelper.StoreHome>();

  expectTypeOf<StoreHomeInstance>().not.toBeAny();
  expectTypeOf<StoreHomeInstance>().toBeObject();
  expectTypeOf<StoreHomeInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<StoreHomeInstance>().toEqualTypeOf<UniHelper.StoreHomeInstance>();
});
