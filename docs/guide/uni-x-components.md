# @uni-helper/uni-x-components

## 介绍

这个包是 `@uni-helper/uni-typed` 项目的一部分。它把 uni-app-x、uni-ui-x 与 uni-cloud-x 组件包装为可导入的 Vue v3 组件。组件带 TypeScript 实例类型。

它是 [`@uni-helper/uni-app-x-components`](./uni-app-x-components.md)、[`@uni-helper/uni-ui-x-components`](./uni-ui-x-components.md) 与 [`@uni-helper/uni-cloud-x-components`](./uni-cloud-x-components.md) 的集合。

与 [`@uni-helper/uni-x-types`](./uni-x-types.md) 不同，这个包允许在 Vue SFC 中直接导入组件。按 PascalCase 使用即可。它不依赖模板的全局识别。

::: tip

如果你只希望在 Template 里获得类型提示，安装 [`@uni-helper/uni-x-types`](./uni-x-types.md) 即可，无需安装这个包。

:::

## 适用范围

- uni-app-x 蒸汽（Vapor）模式。
- 包只发 `.uvue` 源码，不预编译。蒸汽模式在编译期消除模板，预编译的 JS render 函数在 x 上不可用。

## 安装与配置

```shell
npm i -D @uni-helper/uni-x-components
```

更新 `tsconfig.json`：

```jsonc
{
  "compilerOptions": {
    "moduleResolution": "Bundler",
    "types": ["@uni-helper/uni-x-types"]
  },
  "vueCompilerOptions": {
    "extensions": [".vue", ".uvue"]
  },
  "include": ["**/*.uvue", "**/*.ts"]
}
```

## 使用

### 局部导入

直接按需导入需要的组件，在 Template 中以 PascalCase 使用。

```vue
<script setup lang="ts">
import { UniLink, View } from '@uni-helper/uni-x-components';
</script>

<template>
  <View>
    <UniLink target="_blank" link="https://example.com">link</UniLink>
  </View>
</template>
```

### 全局注册

```ts
import { createSSRApp } from "vue";
import XComponents from "@uni-helper/uni-x-components";

export function createApp() {
  const app = createSSRApp(App);
  app.use(XComponents);
  return { app };
}
```

### easycom

项目要用 `pages.json` 的 `easycom.custom` 把标签指向组件源码目录。

- 内置组件：`node_modules/@uni-helper/uni-app-x-components/src/components/*`
- uni-ui-x 组件：`node_modules/@uni-helper/uni-ui-x-components/src/components/*`
- `unicloud-db`：`node_modules/@uni-helper/uni-cloud-x-components/src/components/*`

三条规则都要写。官方文档说 `node_modules` 下的 easycom 可能报错。报错时把组件目录复制到 `uni_modules`。

## 已知限制

- 封装会多一层节点。需要 `flatten`、原生对象访问（`getAndroidView`）或拍平性能的场景，直接用内置标签。
- 不要和 `@uni-helper/uni-components` 装进同一个程序：两者都注册同名全局组件。

## 相关

- 细分来源：[uni-app-x-components](/guide/uni-app-x-components)、[uni-ui-x-components](/guide/uni-ui-x-components)
- 只装类型：[uni-x-types](/guide/uni-x-types)
