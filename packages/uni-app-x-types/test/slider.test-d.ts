import type {
  Slider,
  SliderInstance,
  SliderProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Slider", () => {
  expectTypeOf<SliderProps>().toBeObject();
  expectTypeOf<SliderProps>().toEqualTypeOf<UniHelper.SliderProps>();
  expectTypeOf<SliderProps["name"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<Slider>().not.toBeAny();
  expectTypeOf<Slider>().toEqualTypeOf<UniHelper.Slider>();

  expectTypeOf<SliderInstance>().not.toBeAny();
  expectTypeOf<SliderInstance>().toBeObject();
  expectTypeOf<SliderInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<SliderInstance>().toEqualTypeOf<UniHelper.SliderInstance>();
});
