# uni-app-x-components

uni-app-x 组件的 Vue SFC 封装。根仓库约定见 [../../AGENTS.md](../../AGENTS.md)，本文件只记本包差异。

## 与其他组件包的关键差异

- 只发 `.uvue` 源码，**不预编译**。uni-app-x 蒸汽模式在编译期消除模板，tsdown 产出的 JS render 函数在 x 上不能用。
- `dist/` 只有类型声明；`src/components/**` 是随包发布的源码。

## Layout

- `src/components/<组件>/<组件>.uvue` + `index.ts`，一组件一目录。
- `src/index.ts` 默认导出一个遍历 `components` 调 `app.component` 的 install 插件。

## Gotchas

- `.uvue` 的 `script` 用 `lang="ts"`，与类型包的适用范围一致。
- 包装组件用 `defineExpose(props)` 暴露属性。`unicloud-db` 另用 Proxy 转发元素方法。`tsconfig.x.json` 会检查这些模板。
- 项目要用 `pages.json` 的 `easycom.custom` 把标签指向 `node_modules/@uni-helper/uni-app-x-components/src/components/*`。官方文档说 `node_modules` 下的 easycom 可能报错。报错时把目录复制到 `uni_modules`。
- 封装会多一层节点。需要 `flatten`、原生对象访问（`getAndroidView`）或拍平性能的场景，直接用内置标签。
