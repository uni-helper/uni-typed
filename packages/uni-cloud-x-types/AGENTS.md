# uni-cloud-x-types

为 uni-app-x 的 `<unicloud-db>` 提供 TypeScript 类型，只发类型不发 JS。根仓库约定见 [../../AGENTS.md](../../AGENTS.md)，本文件只记本包差异。

## 范围

- 只服务 uni-app-x 蒸汽（Vapor）模式。
- 只覆盖一个组件：`unicloud-db`。
- 旧版 uni-app 的 `unicloud-db` 不归本包，见 `uni-cloud-types`。

## Entry points

- `.` → `dist/index.d.mts` / `dist/index.d.cts`（types-only，无 `default` 条件）

## Layout

- `src/unicloud-db.ts`：属性、事件、元素方法。
- `src/common.ts`：`CommonProps` 与 `UniEvent`。`index.ts` 不导出它，避免集合包 `export *` 撞名。
- `test/unicloud-db.test-d.ts`：与 `UniHelper.*` 镜像对照，并固定一个属性类型。

## Gotchas

- 真源是 <https://doc.dcloud.net.cn/uni-app-x/component/unicloud-db.html>，不是旧版 uniCloud 页面。两边的属性表不同。
- x 版没有 `spaceInfo`、`foreign-key`、`ssr-key`。`action` 已废弃。`manual` 与 `loadtime="manual"` 同时存在。
- `dataList` 与查询结果都是 UTSJSONObject。TS 没有对应类型，落成 `any`。
- `GlobalComponents` 的键用 PascalCase（`UnicloudDb`）。JSX 内置元素的键才用标签原名。
