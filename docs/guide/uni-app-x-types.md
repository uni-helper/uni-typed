# @uni-helper/uni-app-x-types

## 介绍

这个包是 `@uni-helper/uni-typed` 项目的一部分，为 uni-app-x 组件提供 TypeScript 类型。每个组件的 props 与官方文档的「属性」表一致。

## 适用范围

- uni-app-x 蒸汽（Vapor）模式。
- 模板的 `<script>` 用 `lang="ts"`，或省略 `lang`（HBuilderX 5.31+ 蒸汽模式默认 `ts`）。

以下情况类型不生效：

- `lang="uts"`：`vue-tsc` 会跳过整个文件，连模板都不检查。
- VDOM 模式：其默认 `lang` 是 `uts`，同上。

## 安装与配置

```shell
npm i -D @uni-helper/uni-app-x-types
```

更新 `tsconfig.json`：

```jsonc
{
  "compilerOptions": {
    "moduleResolution": "Bundler",
    "types": ["@uni-helper/uni-app-x-types"]
  },
  "vueCompilerOptions": {
    // Volar 默认只处理 .vue，必须显式加上 .uvue
    "extensions": [".vue", ".uvue"]
  },
  "include": ["**/*.uvue", "**/*.ts"]
}
```

`vueCompilerOptions.extensions` 是关键。漏了它，`vue-tsc` 会跳过全部 `.uvue` 文件。此时没有报错。

## 使用

```vue
<template>
  <view :hoverStartTime="50">
    <text>hi</text>
  </view>
</template>
```

`:hoverStartTime` 绑定错类型会有报错。

## 已知限制

- kebab-case 绑定（`:hover-start-time`）不检查属性类型。这是 Vue 模板的限制。改用 camelCase 或 `v-bind` 对象。
- 与 Vue 内置元素重名的 14 个标签（`view`、`text`、`input` 等）需要同时声明 `vue/jsx-runtime` 的 `JSX.IntrinsicElements`。本包已处理。
- 不要和 `@uni-helper/uni-app-types` 装进同一个程序。两者都注册 `view` 等全局标签，会冲突。uni-app 项目装前者。uni-app-x 项目装本包。
