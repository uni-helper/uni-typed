import type {
  UniTabContent,
  UniTabContentInstance,
  UniTabContentProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniTabContent", () => {
  expectTypeOf<UniTabContentProps>().toBeObject();
  expectTypeOf<UniTabContentProps>().toEqualTypeOf<UniHelper.UniTabContentProps>();

  expectTypeOf<UniTabContent>().not.toBeAny();
  expectTypeOf<UniTabContent>().toEqualTypeOf<UniHelper.UniTabContent>();

  expectTypeOf<UniTabContentInstance>().not.toBeAny();
  expectTypeOf<UniTabContentInstance>().toBeObject();
  expectTypeOf<UniTabContentInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniTabContentInstance>().toEqualTypeOf<UniHelper.UniTabContentInstance>();
});
