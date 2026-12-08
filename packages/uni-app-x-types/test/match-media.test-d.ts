import type {
  MatchMedia,
  MatchMediaInstance,
  MatchMediaProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("MatchMedia", () => {
  expectTypeOf<MatchMediaProps>().toBeObject();
  expectTypeOf<MatchMediaProps>().toEqualTypeOf<UniHelper.MatchMediaProps>();
  expectTypeOf<MatchMediaProps["width"]>().toEqualTypeOf<
    string | number | undefined
  >();

  expectTypeOf<MatchMedia>().not.toBeAny();
  expectTypeOf<MatchMedia>().toEqualTypeOf<UniHelper.MatchMedia>();

  expectTypeOf<MatchMediaInstance>().not.toBeAny();
  expectTypeOf<MatchMediaInstance>().toBeObject();
  expectTypeOf<MatchMediaInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<MatchMediaInstance>().toEqualTypeOf<UniHelper.MatchMediaInstance>();
});
