import type {
  VoipRoom,
  VoipRoomInstance,
  VoipRoomProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("VoipRoom", () => {
  expectTypeOf<VoipRoomProps>().toBeObject();
  expectTypeOf<VoipRoomProps>().toEqualTypeOf<UniHelper.VoipRoomProps>();
  expectTypeOf<VoipRoomProps["openid"]>().toEqualTypeOf<string | undefined>();

  expectTypeOf<VoipRoom>().not.toBeAny();
  expectTypeOf<VoipRoom>().toEqualTypeOf<UniHelper.VoipRoom>();

  expectTypeOf<VoipRoomInstance>().not.toBeAny();
  expectTypeOf<VoipRoomInstance>().toBeObject();
  expectTypeOf<VoipRoomInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<VoipRoomInstance>().toEqualTypeOf<UniHelper.VoipRoomInstance>();
});
