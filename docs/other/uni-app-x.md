# uni-app-x 与 uni-ui-x

## 结论

本仓库提供 8 个 x 包：

| 包                                                                  | 内容                         |
| ------------------------------------------------------------------- | ---------------------------- |
| [@uni-helper/uni-app-x-types](/guide/uni-app-x-types)               | 79 个内置组件的类型          |
| [@uni-helper/uni-ui-x-types](/guide/uni-ui-x-types)                 | 33 个 uni-ui-x 组件的类型    |
| [@uni-helper/uni-cloud-x-types](/guide/uni-cloud-x-types)           | x 版 `unicloud-db` 的类型    |
| [@uni-helper/uni-x-types](/guide/uni-x-types)                       | 以上三者的集合               |
| [@uni-helper/uni-app-x-components](/guide/uni-app-x-components)     | 内置组件的 `.uvue` 封装      |
| [@uni-helper/uni-ui-x-components](/guide/uni-ui-x-components)       | uni-ui-x 组件的 `.uvue` 封装 |
| [@uni-helper/uni-cloud-x-components](/guide/uni-cloud-x-components) | x 版 `unicloud-db` 的封装    |
| [@uni-helper/uni-x-components](/guide/uni-x-components)             | 以上三个组件包的集合         |

x 的 8 个包**只服务蒸汽（Vapor）模式**。

`unicloud-db` 有两个版本。旧版归 `uni-cloud-types` 与 `uni-cloud-components`。x 版归 `uni-cloud-x-types` 与 `uni-cloud-x-components`。两个版本不能进同一个程序：它们都声明 `UniHelper.UnicloudDb`，编译报 TS2300。官方文档里两边的属性表不同，见 [uni-cloud-x-types](/guide/uni-cloud-x-types)。

## 为什么只能服务蒸汽模式

类型检查由 `vue-tsc` 完成，它需要能解析 `<script>` 的内容。实测：

| `<script>`   | 模板类型检查           |
| ------------ | ---------------------- |
| 无 script    | 生效                   |
| `lang="ts"`  | 生效                   |
| `lang="uts"` | 不生效，整个文件被跳过 |
| `lang="js"`  | 不生效                 |
| 省略 `lang`  | 不生效（按 js 处理）   |

蒸汽模式从 HBuilderX 5.31 起把 `lang` 默认值改为 `ts`，正好落在可检查区间。VDOM 模式要求 `lang="uts"`，用不上。

## 两个必须配的开关

1. `tsconfig.json` 的 `compilerOptions.types` 加上对应包。
2. `tsconfig.json` 的 `vueCompilerOptions.extensions` 加上 `".uvue"`。Volar 默认只处理 `.vue`；漏了这一项，`vue-tsc` 会静默跳过全部 `.uvue`，没有任何报错。

## 为什么和 uni-app 的包不能同时装

两边都往 `UniHelper` 命名空间和 Vue 的 `GlobalComponents` 里注册同名条目（`view`、`text`、`uni-rate` 等），同一个 TS 程序里会报大量 `TS2300` 与 `TS2717`。本仓库因此把 x 的四个包放进独立的 `tsconfig.x.json`。

真实项目二选一：uni-app 用 `@uni-helper/uni-types`，uni-app-x 用 x 的两个类型包。

## 组件包为什么不预编译

uni-app-x 蒸汽模式在编译期消除模板。`tsdown` 产出的是 VDOM 的 JS render 函数，在 x 上没有运行时支持。所以 x 的组件包只发 `.uvue` 源码，由项目的 uni-app-x 编译器编译。

`node_modules` 下的 easycom 有已知问题，官方文档建议把组件目录复制到 `uni_modules`。

## 数据来源

- 内置组件：官方文档仓库 `dcloudio/unidocs-uni-app-x-zh` 的 `docs/.vuepress/utils/utsComJson.json`。
- uni-ui-x：`gitcode.com/dcloud/uni-ui-x` 源码，默认值取 `withDefaults`。

## 已知限制

- kebab-case 绑定（`:hover-class`）不检查属性类型，这是 Vue 的限制。用 camelCase 或 `v-bind` 对象。
- 文档没写结构的字段落成 `any`。
