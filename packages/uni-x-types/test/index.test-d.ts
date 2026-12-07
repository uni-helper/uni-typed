import type {
  UnicloudDb,
  UnicloudDbProps,
  UniLink,
  UniLinkProps,
  View,
  ViewProps,
} from "@uni-helper/uni-x-types";
import { describe, expectTypeOf } from "vitest";

// 集合包的价值是「一次引入拿到三个来源的类型」。这里同时引用 uni-app-x、uni-ui-x 与 uni-cloud 的类型，
// 若任一来源断链，断言立刻失败。
describe("@uni-helper/uni-x-types", () => {
  expectTypeOf<ViewProps>().toBeObject();
  expectTypeOf<ViewProps>().toEqualTypeOf<UniHelper.ViewProps>();
  expectTypeOf<View>().not.toBeAny();

  expectTypeOf<UniLinkProps>().toBeObject();
  expectTypeOf<UniLinkProps>().toEqualTypeOf<UniHelper.UniLinkProps>();
  expectTypeOf<UniLink>().not.toBeAny();

  expectTypeOf<UnicloudDbProps>().toBeObject();
  expectTypeOf<UnicloudDbProps>().toEqualTypeOf<UniHelper.UnicloudDbProps>();
  expectTypeOf<UnicloudDb>().not.toBeAny();
});
