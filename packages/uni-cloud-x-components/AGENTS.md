# uni-cloud-x-components

uni-app-x `unicloud-db` 的 `.uvue` 封装。根仓库约定见 [../../AGENTS.md](../../AGENTS.md)，本文件只记本包差异。

## 与其他组件包的关键差异

- 只发 `.uvue` 源码，**不预编译**。本包自身的 `build` 是 `exit 0`。
- 只包装一个组件：`unicloud-db`。
- 旧的 `uni-cloud-components` 包装的是 uni-app 的 `.vue` 版本，两者不可互换。

## Layout

- `src/components/unicloud-db/unicloud-db.uvue` + `index.ts`。
- `src/index.ts` 默认导出 install 插件。

## Gotchas

- 内置元素的方法（`loadData`、`loadMore`、`add`、`remove`、`update`）与 `dataList` 只能通过 ref 取得。本包用 `defineExpose` 转发。
- 插槽作用域要在包装里转发，否则 `<UnicloudDb v-slot:default="{ data }">` 拿不到数据。
- `defineProps<Omit<UnicloudDbProps, "ref">>()`。模板上的 `ref="inner"` 占用 `ref`。不排除它，编译器报 TS2783（`ref` 重复）。
- `onLoad` / `onError` 也是声明式属性。它们靠 `v-bind="props"` 传给元素。Vue 把 `on*` 键当监听器。
- 与 `uni-x-components` 同装时不要在模板里同时用 `<unicloud-db>` 与 `<UnicloudDb>`。两者是同一标签。
