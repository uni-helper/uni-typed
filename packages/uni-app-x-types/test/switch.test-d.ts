import type {
  Switch,
  SwitchInstance,
  SwitchProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Switch", () => {
  expectTypeOf<SwitchProps>().toBeObject();
  expectTypeOf<SwitchProps>().toEqualTypeOf<UniHelper.SwitchProps>();
  expectTypeOf<SwitchProps["name"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<Switch>().not.toBeAny();
  expectTypeOf<Switch>().toEqualTypeOf<UniHelper.Switch>();

  expectTypeOf<SwitchInstance>().not.toBeAny();
  expectTypeOf<SwitchInstance>().toBeObject();
  expectTypeOf<SwitchInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<SwitchInstance>().toEqualTypeOf<UniHelper.SwitchInstance>();
});
