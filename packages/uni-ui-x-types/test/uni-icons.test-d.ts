import type {
  UniIcons,
  UniIconsInstance,
  UniIconsProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniIcons", () => {
  expectTypeOf<UniIconsProps>().toBeObject();
  expectTypeOf<UniIconsProps>().toEqualTypeOf<UniHelper.UniIconsProps>();
  expectTypeOf<UniIconsProps["type"]>().toEqualTypeOf<any | undefined>();

  expectTypeOf<UniIcons>().not.toBeAny();
  expectTypeOf<UniIcons>().toEqualTypeOf<UniHelper.UniIcons>();

  expectTypeOf<UniIconsInstance>().not.toBeAny();
  expectTypeOf<UniIconsInstance>().toBeObject();
  expectTypeOf<UniIconsInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniIconsInstance>().toEqualTypeOf<UniHelper.UniIconsInstance>();
});
