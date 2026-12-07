import type {
  LivePlayer,
  LivePlayerInstance,
  LivePlayerProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("LivePlayer", () => {
  expectTypeOf<LivePlayerProps>().toBeObject();
  expectTypeOf<LivePlayerProps>().toEqualTypeOf<UniHelper.LivePlayerProps>();
  expectTypeOf<LivePlayerProps["src"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<LivePlayer>().not.toBeAny();
  expectTypeOf<LivePlayer>().toEqualTypeOf<UniHelper.LivePlayer>();

  expectTypeOf<LivePlayerInstance>().not.toBeAny();
  expectTypeOf<LivePlayerInstance>().toBeObject();
  expectTypeOf<LivePlayerInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<LivePlayerInstance>().toEqualTypeOf<UniHelper.LivePlayerInstance>();
});
