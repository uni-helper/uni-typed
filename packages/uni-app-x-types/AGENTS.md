# uni-app-x-types

为 uni-app-x 组件提供 TypeScript 类型，只发类型不发 JS。根仓库约定见 [../../AGENTS.md](../../AGENTS.md)，本文件只记本包差异。

## 范围

- 只服务 uni-app-x 蒸汽（Vapor）模式，`<script lang="ts">` 或省略 `lang`。
- 不支持 uts：`lang="uts"` 的 `.uvue` 会被 vue-tsc 跳过，模板检查不生效。
- 不支持 VDOM 模式。

## Entry points

- `.` → `dist/index.d.mts` / `dist/index.d.cts`（types-only，无 `default` 条件）

## Layout

- `src/<组件>.ts` 平铺（79 个组件，一组件一文件）。
- `src/common.ts`：`CommonProps`、`UniEvent`、`UniCustomEvent`。
- `src/events.ts`：全部事件的详情类型，跨组件去重（不是组件）。
- `unicloud-db` 不在本包，归 `@uni-helper/uni-cloud-x-types`。
- `test/<组件>.test-d.ts` 与 `src/` 一一对应。

## Gotchas

- 数据源是官方文档仓库的 `docs/.vuepress/utils/utsComJson.json`，不是 HTML 页面。
- `tsconfig.x.json` 的 `include` 含 `*.uvue`，`vueCompilerOptions.extensions` 含 `.uvue`。`pnpm typecheck` 的第二遍会检查包装组件模板。
- 每个有自有属性的组件，测试固定至少一个属性的具体类型。只比 `UniHelper` 镜像抓不到缺失的属性。
- Volar 用 `vue/jsx-runtime` 的 `JSX.IntrinsicElements` 检查内置标签。因此，与 Vue 内置元素重名的 14 个标签（view、text、input 等）必须同时声明该模块。只写 `GlobalComponents` 不生效。
- `GlobalComponents` 的键用 PascalCase（`UniLink`）。`JSX.IntrinsicElements` / `IntrinsicElementAttributes` 的键才用标签原名；带连字符的键必须加引号。
- kebab-case 绑定（`:hover-class`）不检查属性类型，这是 Vue 的限制；camelCase 绑定和 `v-bind` 对象才检查。
