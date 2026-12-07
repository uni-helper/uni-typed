import install, {
  UnicloudDb,
  UniLink,
  View,
} from "@uni-helper/uni-x-components";
import { describe, expectTypeOf } from "vitest";
import type { Plugin } from "vue";

// 集合包的价值是「一次引入拿到三组组件」。任一来源的导出断掉，断言立刻失败。
describe("@uni-helper/uni-x-components", () => {
  expectTypeOf(install).toEqualTypeOf<Plugin>();

  expectTypeOf(View).not.toBeAny();
  expectTypeOf(UniLink).not.toBeAny();
  expectTypeOf(UnicloudDb).not.toBeAny();
});
