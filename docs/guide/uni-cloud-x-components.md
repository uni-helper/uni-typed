# @uni-helper/uni-cloud-x-components

## 介绍

这个包是 `@uni-helper/uni-typed` 项目的一部分。它把 uni-app-x 的 `<unicloud-db>` 包装为可导入的 Vue v3 组件，并带上 TypeScript 类型。

它对应 [uni-app-x 的 unicloud-db 文档](https://doc.dcloud.net.cn/uni-app-x/component/unicloud-db.html)。旧版 uni-app 的同名组件用 [`@uni-helper/uni-cloud-components`](./uni-cloud-components.md)。

::: tip

如果你只希望在 Template 里获得类型提示，安装 [`@uni-helper/uni-cloud-x-types`](./uni-cloud-x-types.md) 即可，无需安装这个包。

:::

## 适用范围

- uni-app-x 蒸汽（Vapor）模式。
- 只发 `.uvue` 源码，不预编译。

## 安装与配置

```shell
npm i -D @uni-helper/uni-cloud-x-components
```

更新 `tsconfig.json`：

```jsonc
{
  "compilerOptions": {
    "moduleResolution": "Bundler",
    "types": ["@uni-helper/uni-cloud-x-types"]
  },
  "vueCompilerOptions": {
    "extensions": [".vue", ".uvue"]
  },
  "include": ["**/*.uvue", "**/*.ts"]
}
```

## 使用

### 局部导入

```vue
<script setup lang="ts">
import { UnicloudDb } from '@uni-helper/uni-cloud-x-components';
</script>

<template>
  <UnicloudDb
    v-slot:default="{ data, loading, error, pagination }"
    collection="users"
    :getcount="true"
    @load="onLoad"
  >
    <view v-for="item in data" :key="item._id">{{ item.name }}</view>
  </UnicloudDb>
</template>
```

### 全局注册

```ts
import { createSSRApp } from "vue";
import UnicloudDb from "@uni-helper/uni-cloud-x-components";

export function createApp() {
  const app = createSSRApp(App);
  app.use(UnicloudDb);
  return { app };
}
```

## 方法

组件转发内置元素的方法：

```ts
import type { UnicloudDbInstance } from "@uni-helper/uni-cloud-x-types";

const db = ref<UnicloudDbInstance>();
db.value?.loadData({ clear: true });
db.value?.loadMore();
db.value?.add({ name: "tom" });
db.value?.update("id-1", { name: "jerry" });
db.value?.remove("id-1");
```

`dataList` 也通过 `db.value?.dataList` 读取。

## 已知限制

- 包装多一层节点。需要拍平性能时，直接用 `<unicloud-db>` 配 [`@uni-helper/uni-cloud-x-types`](./uni-cloud-x-types.md)。
- 不要在同一个模板里混用 `<unicloud-db>` 与 `<UnicloudDb>`。两者是同一标签。

## 相关

- [uni-cloud-x-types](/guide/uni-cloud-x-types)
- [uni-x-components](/guide/uni-x-components)
