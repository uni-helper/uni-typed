import type {
  UniCalendarView,
  UniCalendarViewInstance,
  UniCalendarViewProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniCalendarView", () => {
  expectTypeOf<UniCalendarViewProps>().toBeObject();
  expectTypeOf<UniCalendarViewProps>().toEqualTypeOf<UniHelper.UniCalendarViewProps>();
  expectTypeOf<UniCalendarViewProps["modelValue"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<UniCalendarView>().not.toBeAny();
  expectTypeOf<UniCalendarView>().toEqualTypeOf<UniHelper.UniCalendarView>();

  expectTypeOf<UniCalendarViewInstance>().not.toBeAny();
  expectTypeOf<UniCalendarViewInstance>().toBeObject();
  expectTypeOf<UniCalendarViewInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniCalendarViewInstance>().toEqualTypeOf<UniHelper.UniCalendarViewInstance>();
});
