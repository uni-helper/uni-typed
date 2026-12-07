import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * scroll-view 嵌套模式场景中属于嵌套内层 scroll-view 的父节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/nested-scroll-body.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _NestedScrollBodyProps = CommonProps;

type _NestedScrollBody = DefineComponent<_NestedScrollBodyProps>;

/** scroll-view 嵌套模式场景中属于嵌套内层 scroll-view 的父节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染实例 */
type _NestedScrollBodyInstance = InstanceType<_NestedScrollBody>;

export type {
  _NestedScrollBody as NestedScrollBody,
  _NestedScrollBodyInstance as NestedScrollBodyInstance,
  _NestedScrollBodyProps as NestedScrollBodyProps,
};

declare global {
  namespace UniHelper {
    /** scroll-view 嵌套模式场景中属于嵌套内层 scroll-view 的父节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染属性 */
    export type NestedScrollBodyProps = _NestedScrollBodyProps;
    /**
     * scroll-view 嵌套模式场景中属于嵌套内层 scroll-view 的父节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/nested-scroll-body.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type NestedScrollBody = _NestedScrollBody;
    /** scroll-view 嵌套模式场景中属于嵌套内层 scroll-view 的父节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染实例 */
    export type NestedScrollBodyInstance = _NestedScrollBodyInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * scroll-view 嵌套模式场景中属于嵌套内层 scroll-view 的父节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/nested-scroll-body.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "nested-scroll-body": _NestedScrollBody;
  }
}
