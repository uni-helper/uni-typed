# @uni-helper/uni-cloud-x-types

为 uni-app-x 的 `<unicloud-db>` 组件提供 TypeScript 类型。只发类型，不发 JS。

这个包是 `@uni-helper/uni-typed` 项目的一部分。它对应 uni-app-x 的 `unicloud-db`。旧版 uni-app 的 `unicloud-db` 用 [`@uni-helper/uni-cloud-types`](../uni-cloud-types)。

## 适用范围

- uni-app-x 蒸汽（Vapor）模式。
- 模板 `<script>` 用 `lang="ts"` 或省略 `lang`。
- 不支持 uts 与 VDOM 模式。

## 安装

```shell
npm i -D @uni-helper/uni-cloud-x-types
```

## 配置

`tsconfig.json` 加三项：

```json
{
  "compilerOptions": {
    "types": ["@uni-helper/uni-cloud-x-types"]
  },
  "vueCompilerOptions": {
    "extensions": [".vue", ".uvue"]
  }
}
```

`vueCompilerOptions.extensions` 只在声明 `.uvue` 时生效。漏了它，`vue-tsc` 会跳过全部 `.uvue` 文件。此时没有报错。

## 用法

```vue
<template>
  <unicloud-db
    v-slot:default="{ data, loading, error, pagination }"
    collection="users"
    :getcount="true"
    loadtime="manual"
    @load="onLoad"
  >
    <view v-for="item in data" :key="item._id">{{ item.name }}</view>
  </unicloud-db>
</template>
```

## 与旧版的差异

x 版没有 `spaceInfo`、`foreign-key`、`ssr-key` 三个属性。x 版有 `id` 与 `manual`。

## 已知限制

- 属性类型来自官方文档表格。文档缺字段时落成 `any`。
- kebab-case 绑定（`:page-current`）不检查属性类型。改用 camelCase（`:pageCurrent`）或 `v-bind` 对象。
- 元素方法（`loadData`、`loadMore` 等）的类型在 `UnicloudDbInstance` 上。模板 `ref` 的自动推断不包含它们。

## 相关

- [uni-app-x unicloud-db 文档](https://doc.dcloud.net.cn/uni-app-x/component/unicloud-db.html)
- [uniCloud unicloud-db 文档](https://doc.dcloud.net.cn/uniCloud/unicloud-db.html)
