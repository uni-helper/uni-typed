# @uni-helper/uni-ui-x-components

带有 TypeScript 类型的 uni-ui-x 组件。33 个 uni-ui-x 组件的 `.uvue` 封装，随包发源码。

这个包是 `@uni-helper/uni-typed` 项目的一部分。

## 适用范围

- uni-app-x 蒸汽（Vapor）模式。
- 模板 `<script>` 用 `lang="ts"` 或省略 `lang`。
- 不支持 uts 与 VDOM 模式。

## 安装

```shell
npm i -D @uni-helper/uni-ui-x-components
```

## 配置

```jsonc
{
  "compilerOptions": {
    "types": ["@uni-helper/uni-ui-x-components"]
  },
  "vueCompilerOptions": {
    // Volar 默认只处理 .vue，需要显式加上 .uvue
    "extensions": [".vue", ".uvue"]
  }
}
```

`vueCompilerOptions.extensions` 只在声明 `.uvue` 时生效。漏了它，`vue-tsc` 会跳过全部 `.uvue` 文件。此时没有报错。

## 已知限制

- kebab-case 绑定（`:hover-class`）不检查属性类型。改用 camelCase（`:hoverClass`）或 `v-bind` 对象。
- 属性类型来自官方文档表格。文档缺字段时落成 `any`。

## 相关

- [uni-app-x 文档](https://doc.dcloud.net.cn/uni-app-x/)
- [uni-ui-x 文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/)
