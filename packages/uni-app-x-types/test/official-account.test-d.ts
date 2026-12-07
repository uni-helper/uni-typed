import type {
  OfficialAccount,
  OfficialAccountInstance,
  OfficialAccountProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("OfficialAccount", () => {
  expectTypeOf<OfficialAccountProps>().toBeObject();
  expectTypeOf<OfficialAccountProps>().toEqualTypeOf<UniHelper.OfficialAccountProps>();

  expectTypeOf<OfficialAccount>().not.toBeAny();
  expectTypeOf<OfficialAccount>().toEqualTypeOf<UniHelper.OfficialAccount>();

  expectTypeOf<OfficialAccountInstance>().not.toBeAny();
  expectTypeOf<OfficialAccountInstance>().toBeObject();
  expectTypeOf<OfficialAccountInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<OfficialAccountInstance>().toEqualTypeOf<UniHelper.OfficialAccountInstance>();
});
