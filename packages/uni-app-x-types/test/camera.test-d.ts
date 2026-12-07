import type {
  Camera,
  CameraInstance,
  CameraProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("Camera", () => {
  expectTypeOf<CameraProps>().toBeObject();
  expectTypeOf<CameraProps>().toEqualTypeOf<UniHelper.CameraProps>();
  expectTypeOf<CameraProps["flash"]>().toEqualTypeOf<
    "auto" | "on" | "off" | "torch" | undefined
  >();

  expectTypeOf<Camera>().not.toBeAny();
  expectTypeOf<Camera>().toEqualTypeOf<UniHelper.Camera>();

  expectTypeOf<CameraInstance>().not.toBeAny();
  expectTypeOf<CameraInstance>().toBeObject();
  expectTypeOf<CameraInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<CameraInstance>().toEqualTypeOf<UniHelper.CameraInstance>();
});
