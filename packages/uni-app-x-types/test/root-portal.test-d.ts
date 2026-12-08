import type {
  RootPortal,
  RootPortalInstance,
  RootPortalProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("RootPortal", () => {
  expectTypeOf<RootPortalProps>().toBeObject();
  expectTypeOf<RootPortalProps>().toEqualTypeOf<UniHelper.RootPortalProps>();
  expectTypeOf<RootPortalProps["enable"]>().toEqualTypeOf<
    boolean | undefined
  >();

  expectTypeOf<RootPortal>().not.toBeAny();
  expectTypeOf<RootPortal>().toEqualTypeOf<UniHelper.RootPortal>();

  expectTypeOf<RootPortalInstance>().not.toBeAny();
  expectTypeOf<RootPortalInstance>().toBeObject();
  expectTypeOf<RootPortalInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<RootPortalInstance>().toEqualTypeOf<UniHelper.RootPortalInstance>();
});
