# uni-ui-x-types

为 uni-ui-x 组件提供 TypeScript 类型，只发类型不发 JS。根仓库约定见 [../../AGENTS.md](../../AGENTS.md)，本文件只记本包差异。

## 范围

- 只服务 uni-app-x 蒸汽（Vapor）模式。uni-ui-x 组件从 HBuilderX 5.34+ 起不再测试 VDOM 模式。
- uni-ui-x 只发 `.uvue` 源码，没有 npm 包。属性与默认值取自 <https://gitcode.com/dcloud/uni-ui-x>。

## Layout

- `src/uni-<组件>.ts` 平铺（33 个文件，含 `uni-collapse-item`、`uni-forms-item` 等子组件）。
- `src/common.ts`：与 `@uni-helper/uni-app-x-types` 结构一致的 `CommonProps`。
- `test/uni-<组件>.test-d.ts` 与 `src/` 一一对应。

## Gotchas

- 默认值以组件源码的 `withDefaults` 为准。`@default` 注释次之。两者冲突时用 `withDefaults`。
- 组件有 4 种 props 写法：`type Props = {...}`、内联泛型、`defineProps({...})`、外部 `types.uts`。改数据源时要全部覆盖。
- `uni-icons` 的 `type` 是 `icons.ts` 导出的联合类型，本包落成 `any`，改不动就别假装精确。
