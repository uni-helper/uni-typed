# @uni-helper/uni-x-types

## 介绍

这个包是 `@uni-helper/uni-typed` 项目的一部分，为 Vue v3 uni-app-x、uni-ui-x 和 uni-cloud-x 组件提供 TypeScript 类型。

它是 `@uni-helper/uni-app-x-types`、`@uni-helper/uni-ui-x-types` 与 `@uni-helper/uni-cloud-x-types` 的集合。装一个包即可获得三套类型。

## 适用范围

与 `@uni-helper/uni-app-x-types` 相同：

- uni-app-x 蒸汽（Vapor）模式。
- 模板的 `<script>` 用 `lang="ts"`，或省略 `lang`（HBuilderX 5.31+ 蒸汽模式默认 `ts`）。

以下情况类型不生效：

- `lang="uts"`：`vue-tsc` 会跳过整个文件，连模板都不检查。
- VDOM 模式：其默认 `lang` 是 `uts`，同上。

## 安装与配置

```shell
npm i -D @uni-helper/uni-x-types
```

更新 `tsconfig.json`：

```jsonc
{
  "compilerOptions": {
    "moduleResolution": "Bundler",
    "types": ["@uni-helper/uni-x-types"]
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
  <uni-link target="_blank" link="https://example.com">link</uni-link>
</template>
```

`<view>` 来自 uni-app-x，`<uni-link>` 来自 uni-ui-x。两者在同一个包里都能拿到提示。

## 已知限制

- kebab-case 绑定（`:hover-start-time`）不检查属性类型。这是 Vue 模板的限制。改用 camelCase 或 `v-bind` 对象。
- 不要和 `@uni-helper/uni-types` 装进同一个程序。两者都注册 `view` 等全局标签，会冲突。uni-app 项目装 `uni-types`。uni-app-x 项目装本包。

## 相关

- 细分来源：[uni-app-x-types](/guide/uni-app-x-types)、[uni-ui-x-types](/guide/uni-ui-x-types)
- 组件封装：[uni-x-components](/guide/uni-x-components)
