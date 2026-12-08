import type {
  ChannelLive,
  ChannelLiveInstance,
  ChannelLiveProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("ChannelLive", () => {
  expectTypeOf<ChannelLiveProps>().toBeObject();
  expectTypeOf<ChannelLiveProps>().toEqualTypeOf<UniHelper.ChannelLiveProps>();
  expectTypeOf<ChannelLiveProps["feedId"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<ChannelLive>().not.toBeAny();
  expectTypeOf<ChannelLive>().toEqualTypeOf<UniHelper.ChannelLive>();

  expectTypeOf<ChannelLiveInstance>().not.toBeAny();
  expectTypeOf<ChannelLiveInstance>().toBeObject();
  expectTypeOf<ChannelLiveInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ChannelLiveInstance>().toEqualTypeOf<UniHelper.ChannelLiveInstance>();
});
