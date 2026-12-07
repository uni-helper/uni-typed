import type {
  Video,
  VideoInstance,
  VideoProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Video", () => {
  expectTypeOf<VideoProps>().toBeObject();
  expectTypeOf<VideoProps>().toEqualTypeOf<UniHelper.VideoProps>();
  expectTypeOf<VideoProps["loop"]>().toEqualTypeOf<boolean | undefined>();

  expectTypeOf<Video>().not.toBeAny();
  expectTypeOf<Video>().toEqualTypeOf<UniHelper.Video>();

  expectTypeOf<VideoInstance>().not.toBeAny();
  expectTypeOf<VideoInstance>().toBeObject();
  expectTypeOf<VideoInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<VideoInstance>().toEqualTypeOf<UniHelper.VideoInstance>();
});
