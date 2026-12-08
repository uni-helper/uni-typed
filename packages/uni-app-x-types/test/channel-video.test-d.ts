import type {
  ChannelVideo,
  ChannelVideoInstance,
  ChannelVideoProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("ChannelVideo", () => {
  expectTypeOf<ChannelVideoProps>().toBeObject();
  expectTypeOf<ChannelVideoProps>().toEqualTypeOf<UniHelper.ChannelVideoProps>();
  expectTypeOf<ChannelVideoProps["feedId"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<ChannelVideo>().not.toBeAny();
  expectTypeOf<ChannelVideo>().toEqualTypeOf<UniHelper.ChannelVideo>();

  expectTypeOf<ChannelVideoInstance>().not.toBeAny();
  expectTypeOf<ChannelVideoInstance>().toBeObject();
  expectTypeOf<ChannelVideoInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ChannelVideoInstance>().toEqualTypeOf<UniHelper.ChannelVideoInstance>();
});
