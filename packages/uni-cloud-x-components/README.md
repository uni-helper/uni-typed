# @uni-helper/uni-cloud-x-components

带有 TypeScript 类型的 uni-app-x `unicloud-db` 组件。随包发 `.uvue` 源码。

这个包是 `@uni-helper/uni-typed` 项目的一部分。它封装 uni-app-x 的 `<unicloud-db>`。旧版 uni-app 的 `unicloud-db` 用 [`@uni-helper/uni-cloud-components`](../uni-cloud-components)。

## 安装

```shell
npm i @uni-helper/uni-cloud-x-components
```

## 用法

全局注册：

```ts
import { createSSRApp } from "vue";
import UnicloudDb from "@uni-helper/uni-cloud-x-components";

export function createApp() {
  const app = createSSRApp(App);
  app.use(UnicloudDb);
  return { app };
}
```

也可以按需导入：

```vue
<script setup lang="ts">
import { UnicloudDb } from "@uni-helper/uni-cloud-x-components";
</script>

<template>
  <UnicloudDb
    v-slot:default="{ data, loading, error }"
    collection="users"
    :getcount="true"
  >
    <view v-for="item in data" :key="item._id">{{ item.name }}</view>
  </UnicloudDb>
</template>
```

## 与直接使用内置标签的差异

- 包装多一层节点。需要拍平性能时，直接用 `<unicloud-db>` 配 [`@uni-helper/uni-cloud-x-types`](../uni-cloud-x-types)。
- 方法已转发：`loadData`、`loadMore`、`add`、`remove`、`update`、`dataList`。
- 插槽作用域已转发：`{ data, loading, hasMore, pagination, error }`。

## 相关

- [uni-app-x unicloud-db 文档](https://doc.dcloud.net.cn/uni-app-x/component/unicloud-db.html)
