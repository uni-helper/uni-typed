import type {
  UniBadgeView,
  UniBadgeViewInstance,
  UniBadgeViewProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniBadgeView", () => {
  expectTypeOf<UniBadgeViewProps>().toBeObject();
  expectTypeOf<UniBadgeViewProps>().toEqualTypeOf<UniHelper.UniBadgeViewProps>();
  expectTypeOf<UniBadgeViewProps["text"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<UniBadgeView>().not.toBeAny();
  expectTypeOf<UniBadgeView>().toEqualTypeOf<UniHelper.UniBadgeView>();

  expectTypeOf<UniBadgeViewInstance>().not.toBeAny();
  expectTypeOf<UniBadgeViewInstance>().toBeObject();
  expectTypeOf<UniBadgeViewInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniBadgeViewInstance>().toEqualTypeOf<UniHelper.UniBadgeViewInstance>();
});
