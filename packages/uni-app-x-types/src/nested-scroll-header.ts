import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * scroll-view 嵌套模式场景中属于外层 scroll-view 的节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/nested-scroll-header.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _NestedScrollHeaderProps = CommonProps;

type _NestedScrollHeader = DefineComponent<_NestedScrollHeaderProps>;

/** scroll-view 嵌套模式场景中属于外层 scroll-view 的节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染实例 */
type _NestedScrollHeaderInstance = InstanceType<_NestedScrollHeader>;

export type {
  _NestedScrollHeader as NestedScrollHeader,
  _NestedScrollHeaderInstance as NestedScrollHeaderInstance,
  _NestedScrollHeaderProps as NestedScrollHeaderProps,
};

declare global {
  namespace UniHelper {
    /** scroll-view 嵌套模式场景中属于外层 scroll-view 的节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染属性 */
    export type NestedScrollHeaderProps = _NestedScrollHeaderProps;
    /**
     * scroll-view 嵌套模式场景中属于外层 scroll-view 的节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/nested-scroll-header.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type NestedScrollHeader = _NestedScrollHeader;
    /** scroll-view 嵌套模式场景中属于外层 scroll-view 的节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染实例 */
    export type NestedScrollHeaderInstance = _NestedScrollHeaderInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * scroll-view 嵌套模式场景中属于外层 scroll-view 的节点，仅支持作为 \ 嵌套模式的直接子节点。不支持复数子节点，渲染时会取其第一个子节点来渲染
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/nested-scroll-header.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "nested-scroll-header": _NestedScrollHeader;
  }
}
