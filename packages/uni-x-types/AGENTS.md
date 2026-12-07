# uni-x-types

为 uni-app-x、uni-ui-x 与 uni-cloud-x 组件提供 TypeScript 类型，是 `uni-app-x-types`、`uni-ui-x-types` 与 `uni-cloud-x-types` 的集合。根仓库约定见 [../../AGENTS.md](../../AGENTS.md)，本文件只记本包差异。

## Layout

- `src/index.ts` 只有三条 `export type *`，分别转发三个来源包。

## Gotchas

- `uni-app-x-types` 与 `uni-ui-x-types` 的 `index.ts` 都不导出 `common.ts`。这与 `uni-app-types`、`uni-ui-types` 一致。`CommonProps` 只作内部底座，因此这里的 `export type *` 不会撞名。
- `unicloud-db` 只由 `uni-cloud-x-types` 提供。`uni-app-x-types` 不包含它。否则两边的 `UniHelper.UnicloudDb` 会重复定义，报 TS2300。
- 旧版 `uni-cloud-types` 不进 x 程序。它声明同一个全局名。
- 本包必须与 `uni-types` 分属不同 TS 程序。两套都注册 `view`、`text` 等全局标签，同程序会大量冲突。
- 只发类型，无运行时代码；`tsdown` 的 `build:done` 钩子删除 `dist/index.cjs` 与 `dist/index.mjs`。
