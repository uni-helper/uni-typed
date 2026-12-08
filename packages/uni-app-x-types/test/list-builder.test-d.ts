import type {
  ListBuilder,
  ListBuilderInstance,
  ListBuilderProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("ListBuilder", () => {
  expectTypeOf<ListBuilderProps>().toBeObject();
  expectTypeOf<ListBuilderProps>().toEqualTypeOf<UniHelper.ListBuilderProps>();
  expectTypeOf<ListBuilderProps["padding"]>().toEqualTypeOf<
    number[] | undefined
  >();

  expectTypeOf<ListBuilder>().not.toBeAny();
  expectTypeOf<ListBuilder>().toEqualTypeOf<UniHelper.ListBuilder>();

  expectTypeOf<ListBuilderInstance>().not.toBeAny();
  expectTypeOf<ListBuilderInstance>().toBeObject();
  expectTypeOf<ListBuilderInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ListBuilderInstance>().toEqualTypeOf<UniHelper.ListBuilderInstance>();
});
