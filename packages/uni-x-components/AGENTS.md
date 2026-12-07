# uni-x-components

uni-app-x、uni-ui-x 与 uni-cloud-x 组件的 Vue SFC 封装，是 `uni-app-x-components`、`uni-ui-x-components` 与 `uni-cloud-x-components` 的集合。根仓库约定见 [../../AGENTS.md](../../AGENTS.md)，本文件只记本包差异。

## 与其他组件包的关键差异

- 只发 `.uvue` 源码，**不预编译**。uni-app-x 蒸汽模式在编译期消除模板，tsdown 产出的 JS render 函数在 x 上不能用。
- `src/components/**` 是随包发布的源码；本包自身的 `build` 是 `exit 0`。

## Layout

- `src/components/index.ts` 只有三条 `export *`，转发三个来源包。
- 本包只导出两个入口：根入口与 `./components`（组件桶）。**没有** `./components/<name>` 子路径：本包自己的 `src/components/` 只有桶文件，其余组件住在来源包里。深导入用来源包，例如 `@uni-helper/uni-app-x-components/components/view`。
- `src/index.ts` 默认导出一个遍历 `components` 调 `app.component` 的 install 插件。
- `test/index.test-d.ts`：断言默认导出是插件，并检查三个来源各有一个组件导出。

## Gotchas

- 三个来源包没有同名组件（实测 79 + 33 + 1，交集为空），因此直接 `export *` 即可。
- `unicloud-db` 的封装只由 `uni-cloud-x-components` 提供。旧版 `uni-cloud-components` 不进 x 程序。
- 本包必须与 `uni-components` 分属不同 TS 程序，理由同两个来源包：全局组件名冲突。
- `.uvue` 的 `script` 用 `lang="ts"`，与类型包的适用范围一致。
