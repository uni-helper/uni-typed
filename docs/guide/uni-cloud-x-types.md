# @uni-helper/uni-cloud-x-types

## 介绍

这个包是 `@uni-helper/uni-typed` 项目的一部分，为 uni-app-x 的 `<unicloud-db>` 组件提供 TypeScript 类型。

它对应 [uni-app-x 的 unicloud-db 文档](https://doc.dcloud.net.cn/uni-app-x/component/unicloud-db.html)。旧版 uni-app 的同名组件用 [`@uni-helper/uni-cloud-types`](./uni-cloud-types.md)。两边的属性表不同。

## 适用范围

- uni-app-x 蒸汽（Vapor）模式。
- 模板的 `<script>` 用 `lang="ts"`，或省略 `lang`。

以下情况类型不生效：

- `lang="uts"`：`vue-tsc` 会跳过整个文件。
- VDOM 模式：其默认 `lang` 是 `uts`，同上。

## 安装与配置

```shell
npm i -D @uni-helper/uni-cloud-x-types
```

更新 `tsconfig.json`：

```jsonc
{
  "compilerOptions": {
    "moduleResolution": "Bundler",
    "types": ["@uni-helper/uni-cloud-x-types"]
  },
  "vueCompilerOptions": {
    // Volar 默认只处理 .vue，必须显式加上 .uvue
    "extensions": [".vue", ".uvue"]
  },
  "include": ["**/*.uvue", "**/*.ts"]
}
```

## 使用

```vue
<template>
  <unicloud-db
    v-slot:default="{ data, loading, error, pagination }"
    :id="'users-db'"
    collection="users"
    :getcount="true"
    loadtime="manual"
    @load="onLoad"
    @error="onError"
  >
    <view v-for="item in data" :key="item._id">{{ item.name }}</view>
  </unicloud-db>
</template>

<script setup lang="ts">
const onLoad = (data: Array<any>, ended: boolean, pagination: { current: number; size: number; count?: number }) => {
  // 联网返回后可以先改数据再渲染
};
</script>
```

手动加载数据：

```ts
import type { UnicloudDbInstance } from "@uni-helper/uni-cloud-x-types";

const db = ref<UnicloudDbInstance>();
db.value?.loadData();
db.value?.loadMore();
```

## 与旧版的属性差异

| 属性          | 旧版         | x 版 |
| ------------- | ------------ | ---- |
| `spaceInfo`   | 有           | 无   |
| `foreign-key` | 有           | 无   |
| `ssr-key`     | 有           | 无   |
| `id`          | 无           | 有   |
| `manual`      | 有（已过时） | 有   |

其余属性与事件相同。

## 已知限制

- kebab-case 绑定（`:page-current`）不检查属性类型。改用 camelCase（`:pageCurrent`）或 `v-bind` 对象。
- 模板 `ref` 的自动推断不含元素方法。需要方法时显式写 `ref<UnicloudDbInstance>()`。
- 不要和 `@uni-helper/uni-cloud-types` 装进同一个程序。两者都声明 `UniHelper.UnicloudDb`，编译报 TS2300。

## 相关

- [uni-cloud-x-components](/guide/uni-cloud-x-components)
- [uni-x-types](/guide/uni-x-types)
