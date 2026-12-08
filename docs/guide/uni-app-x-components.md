# @uni-helper/uni-app-x-components

## 介绍

基于 `@uni-helper/uni-app-x-types` 封装的 uni-app-x 组件，每个组件是一个 `.uvue` 文件。

## 与其它组件包的差异

本包**只发 `.uvue` 源码，不预编译**。uni-app-x 蒸汽模式在编译期消除模板，`tsdown` 产出的 JS render 函数在 x 上不能用。

## 安装

```shell
npm i -D @uni-helper/uni-app-x-components
```

## 使用

easycom 需要在 `pages.json` 里指向包的源码目录：

```jsonc
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^view$": "@uni-helper/uni-app-x-components/src/components/view/view.uvue"
    }
  }
}
```

也可以直接 import：

```ts
import { View } from "@uni-helper/uni-app-x-components";
```

## 注意

- 官方文档说明 `node_modules` 下的 easycom 可能报错。报错时把 `src/components` 复制到项目的 `uni_modules`。
- 封装会多一层节点。需要 `flatten`、`getAndroidView` 或拍平性能的场景，直接用内置标签。

## 实例

包装组件用 `defineExpose` 暴露 props。`unicloud-db` 另转发元素方法。用 `ref` 读取即可：

```vue
<script setup lang="ts">
import { ref } from "vue";
import { UnicloudDb, type UnicloudDbInstance } from "@uni-helper/uni-cloud-x-components";

const db = ref<UnicloudDbInstance>();

const load = () => {
  db.value?.loadData();
};
</script>

<template>
  <UnicloudDb ref="db" collection="users" />
</template>
```
