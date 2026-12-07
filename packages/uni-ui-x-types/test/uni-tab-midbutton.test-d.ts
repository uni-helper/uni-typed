import type {
  UniTabMidbutton,
  UniTabMidbuttonInstance,
  UniTabMidbuttonProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniTabMidbutton", () => {
  expectTypeOf<UniTabMidbuttonProps>().toBeObject();
  expectTypeOf<UniTabMidbuttonProps>().toEqualTypeOf<UniHelper.UniTabMidbuttonProps>();
  expectTypeOf<UniTabMidbuttonProps["width"]>().toEqualTypeOf<
    number | undefined
  >();

  expectTypeOf<UniTabMidbutton>().not.toBeAny();
  expectTypeOf<UniTabMidbutton>().toEqualTypeOf<UniHelper.UniTabMidbutton>();

  expectTypeOf<UniTabMidbuttonInstance>().not.toBeAny();
  expectTypeOf<UniTabMidbuttonInstance>().toBeObject();
  expectTypeOf<UniTabMidbuttonInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniTabMidbuttonInstance>().toEqualTypeOf<UniHelper.UniTabMidbuttonInstance>();
});
