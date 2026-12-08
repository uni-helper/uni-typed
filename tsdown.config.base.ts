import { existsSync } from "node:fs";
import { rm } from "node:fs/promises";
import { defineConfig } from "tsdown";
import Vue from "unplugin-vue/rolldown";

// 类型包没有运行时代码。tsdown 仍会产出空 JS，这里删掉，只留声明文件。
const dropJs = {
  "build:done": async () => {
    await Promise.all(
      ["./dist/index.cjs", "./dist/index.mjs"]
        .filter((path) => existsSync(path))
        .map((path) => rm(path, { force: true })),
    );
  },
};

/** 类型包配置。有 volar 插件的包传两个入口，其余用默认入口。 */
export const typesConfig = (entry = ["./src/index.ts"]) =>
  defineConfig({ entry, dts: true, format: ["esm", "cjs"], hooks: dropJs });

/** 组件包配置。`vue: true` 时用 unplugin-vue 生成 SFC 的声明。 */
export const componentsConfig = ({ vue = false } = {}) =>
  defineConfig({
    entry: ["./src/**/*.ts"],
    dts: vue ? { tsc: { vue: true } } : true,
    format: ["esm", "cjs"],
    platform: "neutral",
    plugins: vue ? [Vue({ isProduction: false })] : [],
  });
