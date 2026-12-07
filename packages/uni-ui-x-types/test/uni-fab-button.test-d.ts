import type {
  UniFabButton,
  UniFabButtonInstance,
  UniFabButtonProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniFabButton", () => {
  expectTypeOf<UniFabButtonProps>().toBeObject();
  expectTypeOf<UniFabButtonProps>().toEqualTypeOf<UniHelper.UniFabButtonProps>();
  expectTypeOf<UniFabButtonProps["plusClass"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<UniFabButton>().not.toBeAny();
  expectTypeOf<UniFabButton>().toEqualTypeOf<UniHelper.UniFabButton>();

  expectTypeOf<UniFabButtonInstance>().not.toBeAny();
  expectTypeOf<UniFabButtonInstance>().toBeObject();
  expectTypeOf<UniFabButtonInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniFabButtonInstance>().toEqualTypeOf<UniHelper.UniFabButtonInstance>();
});
