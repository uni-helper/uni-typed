# 起步

## 概览

`@uni-helper/uni-typed` 是一个为 [uni-app](https://uniapp.dcloud.net.cn/) 打造的 TypeScript 支持库，包含几个子包：

| 名称                                                           | 描述                                                                                                                                        |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| [@uni-helper/uni-app-types](./uni-app-types)                   | 为 Vue v3 uni-app 组件提供 TypeScript 类型。                                                                                                |
| [@uni-helper/uni-cloud-types](./uni-cloud-types)               | 为 Vue v3 uni-cloud 组件提供 TypeScript 类型。                                                                                              |
| [@uni-helper/uni-ui-types](./uni-ui-types)                     | 为 Vue v3 uni-ui 组件提供 TypeScript 类型。                                                                                                 |
| [@uni-helper/uni-types](./uni-types)                           | 为 Vue v3 uni-app、uni-cloud 和 uni-ui 组件提供 TypeScript 类型支持，即以上三者的集合。                                                     |
| [@uni-helper/uni-app-components](./uni-app-components)         | 基于 @uni-helper/uni-app-types 封装 Vue v3 uni-app 组件。                                                                                   |
| [@uni-helper/uni-cloud-components](./uni-cloud-components)     | 基于 @uni-helper/uni-cloud-types 封装 Vue v3 uni-cloud 组件。                                                                               |
| [@uni-helper/uni-ui-components](./uni-ui-components)           | 基于 @uni-helper/uni-ui-types 封装 Vue v3 uni-ui 组件。                                                                                     |
| [@uni-helper/uni-components](./uni-components)                 | 基于 @uni-helper/uni-app-components、@uni-helper/uni-cloud-components 和 @uni-helper/uni-ui-components 封装 Vue v3 组件，即以上三者的集合。 |
| [@uni-helper/uni-app-x-types](./uni-app-x-types)               | 为 uni-app-x 组件提供 TypeScript 类型，仅蒸汽模式。                                                                                         |
| [@uni-helper/uni-ui-x-types](./uni-ui-x-types)                 | 为 uni-ui-x 组件提供 TypeScript 类型，仅蒸汽模式。                                                                                          |
| [@uni-helper/uni-cloud-x-types](./uni-cloud-x-types)           | 为 uni-app-x 的 unicloud-db 组件提供 TypeScript 类型，仅蒸汽模式。                                                                          |
| [@uni-helper/uni-x-types](./uni-x-types)                       | 以上三者加 @uni-helper/uni-cloud-x-types 的集合。                                                                                           |
| [@uni-helper/uni-app-x-components](./uni-app-x-components)     | 基于 @uni-helper/uni-app-x-types 封装 uni-app-x 组件，发 `.uvue` 源码。                                                                     |
| [@uni-helper/uni-ui-x-components](./uni-ui-x-components)       | 基于 @uni-helper/uni-ui-x-types 封装 uni-ui-x 组件，发 `.uvue` 源码。                                                                       |
| [@uni-helper/uni-cloud-x-components](./uni-cloud-x-components) | 基于 @uni-helper/uni-cloud-x-types 封装 uni-app-x 的 unicloud-db，发 `.uvue` 源码。                                                         |
| [@uni-helper/uni-x-components](./uni-x-components)             | 以上三者加 @uni-helper/uni-cloud-x-components 的集合。                                                                                      |

最后 8 个包只支持蒸汽（Vapor）模式，见 [uni-app-x-types](./uni-app-x-types)。

## 致谢

最初在 [uni-base-components-types](https://github.com/satrong/uni-base-components-types) 得到了灵感。

基于 [这个 PR](https://github.com/satrong/uni-base-components-types/pull/5) 完成。

特别感谢 [Volar.js](https://github.com/volarjs/) 和 [Vue Language Tools](https://github.com/vuejs/language-tools) 所有贡献者！没有他们的努力，就不会有该库的诞生！

## 贡献者们

该项目由 [ModyQyW](https://github.com/ModyQyW) 创建。

感谢 [所有贡献者](https://github.com/uni-helper/uni-typed/graphs/contributors) 的付出！

## 赞助

如果这个包对你有所帮助，请考虑 [赞助](https://github.com/ModyQyW/sponsors) 支持，这将有利于项目持续开发和维护。

<p align="center">
  <a href="https://cdn.jsdelivr.net/gh/ModyQyW/sponsors/sponsorkit/sponsors.svg">
    <img src="https://cdn.jsdelivr.net/gh/ModyQyW/sponsors/sponsorkit/sponsors.svg"/>
  </a>
</p>
