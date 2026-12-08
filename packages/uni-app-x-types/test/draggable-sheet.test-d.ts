import type {
  DraggableSheet,
  DraggableSheetInstance,
  DraggableSheetProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("DraggableSheet", () => {
  expectTypeOf<DraggableSheetProps>().toBeObject();
  expectTypeOf<DraggableSheetProps>().toEqualTypeOf<UniHelper.DraggableSheetProps>();
  expectTypeOf<DraggableSheetProps["initialChildSize"]>().toEqualTypeOf<
    number | undefined
  >();

  expectTypeOf<DraggableSheet>().not.toBeAny();
  expectTypeOf<DraggableSheet>().toEqualTypeOf<UniHelper.DraggableSheet>();

  expectTypeOf<DraggableSheetInstance>().not.toBeAny();
  expectTypeOf<DraggableSheetInstance>().toBeObject();
  expectTypeOf<DraggableSheetInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<DraggableSheetInstance>().toEqualTypeOf<UniHelper.DraggableSheetInstance>();
});
