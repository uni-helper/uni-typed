import type {
  Radio,
  RadioInstance,
  RadioProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Radio", () => {
  expectTypeOf<RadioProps>().toBeObject();
  expectTypeOf<RadioProps>().toEqualTypeOf<UniHelper.RadioProps>();
  expectTypeOf<RadioProps["disabled"]>().toEqualTypeOf<boolean | undefined>();

  expectTypeOf<Radio>().not.toBeAny();
  expectTypeOf<Radio>().toEqualTypeOf<UniHelper.Radio>();

  expectTypeOf<RadioInstance>().not.toBeAny();
  expectTypeOf<RadioInstance>().toBeObject();
  expectTypeOf<RadioInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<RadioInstance>().toEqualTypeOf<UniHelper.RadioInstance>();
});
