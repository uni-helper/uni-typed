# @uni-helper/uni-ui-x-types

## 介绍

这个包是 `@uni-helper/uni-typed` 项目的一部分，为 [uni-ui-x](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/) 组件提供 TypeScript 类型。

uni-ui-x 是 DCloud 为 uni-app-x 提供的扩展组件库。它只发 `.uvue` 源码，没有 npm 包。本包的类型从 [gitcode 源码](https://gitcode.com/dcloud/uni-ui-x) 抽取。默认值以源码的 `withDefaults` 为准。

## 适用范围

与 [uni-app-x-types](./uni-app-x-types) 相同：只支持蒸汽模式、`lang="ts"`。

## 安装

```shell
npm i -D @uni-helper/uni-ui-x-types
```

项目需要先通过 `uni_modules` 安装 uni-ui-x 组件。

## 配置

```jsonc
{
  "compilerOptions": {
    "types": ["@uni-helper/uni-ui-x-types"]
  },
  "vueCompilerOptions": {
    "extensions": [".vue", ".uvue"]
  }
}
```

## 已知限制

- `uni-icons` 的 `type` 是 `icons.ts` 导出的联合类型，本包落成 `any`。
- 与 `@uni-helper/uni-ui-types`（uni-app 版 uni-ui）同名组件不同源，不要同时装。
