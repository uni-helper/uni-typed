import type {
  Image,
  ImageInstance,
  ImageProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Image", () => {
  expectTypeOf<ImageProps>().toBeObject();
  expectTypeOf<ImageProps>().toEqualTypeOf<UniHelper.ImageProps>();
  expectTypeOf<ImageProps["src"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<Image>().not.toBeAny();
  expectTypeOf<Image>().toEqualTypeOf<UniHelper.Image>();

  expectTypeOf<ImageInstance>().not.toBeAny();
  expectTypeOf<ImageInstance>().toBeObject();
  expectTypeOf<ImageInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ImageInstance>().toEqualTypeOf<UniHelper.ImageInstance>();
});
