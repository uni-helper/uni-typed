import type {
  Swiper,
  SwiperInstance,
  SwiperProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Swiper", () => {
  expectTypeOf<SwiperProps>().toBeObject();
  expectTypeOf<SwiperProps>().toEqualTypeOf<UniHelper.SwiperProps>();
  expectTypeOf<SwiperProps["indicatorColor"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<Swiper>().not.toBeAny();
  expectTypeOf<Swiper>().toEqualTypeOf<UniHelper.Swiper>();

  expectTypeOf<SwiperInstance>().not.toBeAny();
  expectTypeOf<SwiperInstance>().toBeObject();
  expectTypeOf<SwiperInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<SwiperInstance>().toEqualTypeOf<UniHelper.SwiperInstance>();
});
