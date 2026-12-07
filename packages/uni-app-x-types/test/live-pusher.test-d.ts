import type {
  LivePusher,
  LivePusherInstance,
  LivePusherProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("LivePusher", () => {
  expectTypeOf<LivePusherProps>().toBeObject();
  expectTypeOf<LivePusherProps>().toEqualTypeOf<UniHelper.LivePusherProps>();
  expectTypeOf<LivePusherProps["url"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<LivePusher>().not.toBeAny();
  expectTypeOf<LivePusher>().toEqualTypeOf<UniHelper.LivePusher>();

  expectTypeOf<LivePusherInstance>().not.toBeAny();
  expectTypeOf<LivePusherInstance>().toBeObject();
  expectTypeOf<LivePusherInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<LivePusherInstance>().toEqualTypeOf<UniHelper.LivePusherInstance>();
});
