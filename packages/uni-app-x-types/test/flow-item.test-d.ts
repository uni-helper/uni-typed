import type {
  FlowItem,
  FlowItemInstance,
  FlowItemProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("FlowItem", () => {
  expectTypeOf<FlowItemProps>().toBeObject();
  expectTypeOf<FlowItemProps>().toEqualTypeOf<UniHelper.FlowItemProps>();
  expectTypeOf<FlowItemProps["type"]>().toEqualTypeOf<number | undefined>();

  expectTypeOf<FlowItem>().not.toBeAny();
  expectTypeOf<FlowItem>().toEqualTypeOf<UniHelper.FlowItem>();

  expectTypeOf<FlowItemInstance>().not.toBeAny();
  expectTypeOf<FlowItemInstance>().toBeObject();
  expectTypeOf<FlowItemInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<FlowItemInstance>().toEqualTypeOf<UniHelper.FlowItemInstance>();
});
