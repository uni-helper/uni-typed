import type {
  UniBackarrowCircle,
  UniBackarrowCircleInstance,
  UniBackarrowCircleProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniBackarrowCircle", () => {
  expectTypeOf<UniBackarrowCircleProps>().toBeObject();
  expectTypeOf<UniBackarrowCircleProps>().toEqualTypeOf<UniHelper.UniBackarrowCircleProps>();
  expectTypeOf<UniBackarrowCircleProps["autoBack"]>().toEqualTypeOf<
    boolean | undefined
  >();

  expectTypeOf<UniBackarrowCircle>().not.toBeAny();
  expectTypeOf<UniBackarrowCircle>().toEqualTypeOf<UniHelper.UniBackarrowCircle>();

  expectTypeOf<UniBackarrowCircleInstance>().not.toBeAny();
  expectTypeOf<UniBackarrowCircleInstance>().toBeObject();
  expectTypeOf<UniBackarrowCircleInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniBackarrowCircleInstance>().toEqualTypeOf<UniHelper.UniBackarrowCircleInstance>();
});
