# uni-ui-x-components

uni-ui-x 组件的 Vue SFC 封装。根仓库约定见 [../../AGENTS.md](../../AGENTS.md)，本文件只记本包差异。

## 前置条件

- 项目必须已经通过 `uni_modules` 安装 uni-ui-x，封装只负责转属性，不自带实现。
- 只发 `.uvue` 源码，不预编译，理由见 [../uni-app-x-components/AGENTS.md](../uni-app-x-components/AGENTS.md)。

## Layout

- `src/components/uni-<组件>/uni-<组件>.uvue` + `index.ts`，33 个目录。
- `src/index.ts` 的 install 插件与 `uni-app-x-components` 相同。

## Gotchas

- 属性类型来自 `@uni-helper/uni-ui-x-types`，与源码同源。
- 组件名与官方标签一致，easycom 冲突时删掉封装直接用官方组件。
