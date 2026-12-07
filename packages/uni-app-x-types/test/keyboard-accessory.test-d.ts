import type {
  KeyboardAccessory,
  KeyboardAccessoryInstance,
  KeyboardAccessoryProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("KeyboardAccessory", () => {
  expectTypeOf<KeyboardAccessoryProps>().toBeObject();
  expectTypeOf<KeyboardAccessoryProps>().toEqualTypeOf<UniHelper.KeyboardAccessoryProps>();

  expectTypeOf<KeyboardAccessory>().not.toBeAny();
  expectTypeOf<KeyboardAccessory>().toEqualTypeOf<UniHelper.KeyboardAccessory>();

  expectTypeOf<KeyboardAccessoryInstance>().not.toBeAny();
  expectTypeOf<KeyboardAccessoryInstance>().toBeObject();
  expectTypeOf<KeyboardAccessoryInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<KeyboardAccessoryInstance>().toEqualTypeOf<UniHelper.KeyboardAccessoryInstance>();
});
