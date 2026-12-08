import type {
  OpenContainer,
  OpenContainerInstance,
  OpenContainerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("OpenContainer", () => {
  expectTypeOf<OpenContainerProps>().toBeObject();
  expectTypeOf<OpenContainerProps>().toEqualTypeOf<UniHelper.OpenContainerProps>();
  expectTypeOf<OpenContainerProps["closedColor"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<OpenContainer>().not.toBeAny();
  expectTypeOf<OpenContainer>().toEqualTypeOf<UniHelper.OpenContainer>();

  expectTypeOf<OpenContainerInstance>().not.toBeAny();
  expectTypeOf<OpenContainerInstance>().toBeObject();
  expectTypeOf<OpenContainerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<OpenContainerInstance>().toEqualTypeOf<UniHelper.OpenContainerInstance>();
});
