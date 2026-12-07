# @uni-helper/uni-ui-x-components

## 介绍

基于 `@uni-helper/uni-ui-x-types` 封装的 uni-ui-x 组件，每个组件是一个 `.uvue` 文件。

## 前置条件

项目必须已经通过 `uni_modules` 安装 uni-ui-x。本包只转发属性，不自带组件实现。

## 安装

```shell
npm i -D @uni-helper/uni-ui-x-components
```

## 使用

```ts
import { UniLink } from "@uni-helper/uni-ui-x-components";
```

或按 [uni-app-x-components](./uni-app-x-components) 的方式配置 easycom。

## 注意

- 组件名与官方标签一致，easycom 冲突时删掉封装、直接用官方组件。
- 同样只发 `.uvue` 源码，不预编译。
