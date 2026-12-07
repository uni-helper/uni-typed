import type {
  UniDragCell,
  UniDragCellInstance,
  UniDragCellProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniDragCell", () => {
  expectTypeOf<UniDragCellProps>().toBeObject();
  expectTypeOf<UniDragCellProps>().toEqualTypeOf<UniHelper.UniDragCellProps>();
  expectTypeOf<UniDragCellProps["column"]>().toEqualTypeOf<
    number | undefined
  >();

  expectTypeOf<UniDragCell>().not.toBeAny();
  expectTypeOf<UniDragCell>().toEqualTypeOf<UniHelper.UniDragCell>();

  expectTypeOf<UniDragCellInstance>().not.toBeAny();
  expectTypeOf<UniDragCellInstance>().toBeObject();
  expectTypeOf<UniDragCellInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniDragCellInstance>().toEqualTypeOf<UniHelper.UniDragCellInstance>();
});
