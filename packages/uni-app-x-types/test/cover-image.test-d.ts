import type {
  CoverImage,
  CoverImageInstance,
  CoverImageProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("CoverImage", () => {
  expectTypeOf<CoverImageProps>().toBeObject();
  expectTypeOf<CoverImageProps>().toEqualTypeOf<UniHelper.CoverImageProps>();
  expectTypeOf<CoverImageProps["src"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<CoverImage>().not.toBeAny();
  expectTypeOf<CoverImage>().toEqualTypeOf<UniHelper.CoverImage>();

  expectTypeOf<CoverImageInstance>().not.toBeAny();
  expectTypeOf<CoverImageInstance>().toBeObject();
  expectTypeOf<CoverImageInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<CoverImageInstance>().toEqualTypeOf<UniHelper.CoverImageInstance>();
});
