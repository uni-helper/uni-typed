import type {
  UniEasyinput,
  UniEasyinputInstance,
  UniEasyinputProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniEasyinput", () => {
  expectTypeOf<UniEasyinputProps>().toBeObject();
  expectTypeOf<UniEasyinputProps>().toEqualTypeOf<UniHelper.UniEasyinputProps>();
  expectTypeOf<UniEasyinputProps["name"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<UniEasyinput>().not.toBeAny();
  expectTypeOf<UniEasyinput>().toEqualTypeOf<UniHelper.UniEasyinput>();

  expectTypeOf<UniEasyinputInstance>().not.toBeAny();
  expectTypeOf<UniEasyinputInstance>().toBeObject();
  expectTypeOf<UniEasyinputInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniEasyinputInstance>().toEqualTypeOf<UniHelper.UniEasyinputInstance>();
});
