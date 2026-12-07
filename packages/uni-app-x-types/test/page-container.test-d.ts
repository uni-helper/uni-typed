import type {
  PageContainer,
  PageContainerInstance,
  PageContainerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("PageContainer", () => {
  expectTypeOf<PageContainerProps>().toBeObject();
  expectTypeOf<PageContainerProps>().toEqualTypeOf<UniHelper.PageContainerProps>();
  expectTypeOf<PageContainerProps["show"]>().toEqualTypeOf<
    boolean | undefined
  >();

  expectTypeOf<PageContainer>().not.toBeAny();
  expectTypeOf<PageContainer>().toEqualTypeOf<UniHelper.PageContainer>();

  expectTypeOf<PageContainerInstance>().not.toBeAny();
  expectTypeOf<PageContainerInstance>().toBeObject();
  expectTypeOf<PageContainerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<PageContainerInstance>().toEqualTypeOf<UniHelper.PageContainerInstance>();
});
