import type {
  ShareElement,
  ShareElementInstance,
  ShareElementProps,
} from "@uni-helper/uni-app-x-types";
import { describe, expectTypeOf } from "vitest";
import type { ComponentInternalInstance } from "vue";

describe("ShareElement", () => {
  expectTypeOf<ShareElementProps>().toBeObject();
  expectTypeOf<ShareElementProps>().toEqualTypeOf<UniHelper.ShareElementProps>();
  expectTypeOf<ShareElementProps["shareKey"]>().toEqualTypeOf<
    string | undefined
  >();

  expectTypeOf<ShareElement>().not.toBeAny();
  expectTypeOf<ShareElement>().toEqualTypeOf<UniHelper.ShareElement>();

  expectTypeOf<ShareElementInstance>().not.toBeAny();
  expectTypeOf<ShareElementInstance>().toBeObject();
  expectTypeOf<ShareElementInstance>()
    .toHaveProperty("$")
    .toMatchTypeOf<ComponentInternalInstance>();
  expectTypeOf<ShareElementInstance>().toEqualTypeOf<UniHelper.ShareElementInstance>();
});
