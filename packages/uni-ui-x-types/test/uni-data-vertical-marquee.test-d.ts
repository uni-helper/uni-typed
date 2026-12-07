import type {
  UniDataVerticalMarquee,
  UniDataVerticalMarqueeInstance,
  UniDataVerticalMarqueeProps,
} from "@uni-helper/uni-ui-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("UniDataVerticalMarquee", () => {
  expectTypeOf<UniDataVerticalMarqueeProps>().toBeObject();
  expectTypeOf<UniDataVerticalMarqueeProps>().toEqualTypeOf<UniHelper.UniDataVerticalMarqueeProps>();
  expectTypeOf<UniDataVerticalMarqueeProps["collection"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<UniDataVerticalMarquee>().not.toBeAny();
  expectTypeOf<UniDataVerticalMarquee>().toEqualTypeOf<UniHelper.UniDataVerticalMarquee>();

  expectTypeOf<UniDataVerticalMarqueeInstance>().not.toBeAny();
  expectTypeOf<UniDataVerticalMarqueeInstance>().toBeObject();
  expectTypeOf<UniDataVerticalMarqueeInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<UniDataVerticalMarqueeInstance>().toEqualTypeOf<UniHelper.UniDataVerticalMarqueeInstance>();
});
