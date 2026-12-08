import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 吸顶布局容器 注意：暂时仅支持作为list-view、sticky-section的子节点, sticky-header不支持css样式！当一个容器视图设置多个sticky-header时，后一个sticky-header会停靠在前一个sticky-header的末尾处。
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/sticky-header.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _StickyHeaderProps = CommonProps &
  Partial<{
    /**
     * 长度为 4 的数组，按 top、right、bottom、left 顺序指定内边距
     *
     * 默认为 \[0,0,0,0\]
     */
    padding: number[];
    /**
     * 吸顶时与顶部的距离，单位 px。
     */
    offsetTop: number;
  }>;

type _StickyHeader = DefineComponent<_StickyHeaderProps>;

/** 吸顶布局容器 注意：暂时仅支持作为list-view、sticky-section的子节点, sticky-header不支持css样式！当一个容器视图设置多个sticky-header时，后一个sticky-header会停靠在前一个sticky-header的末尾处。实例 */
type _StickyHeaderInstance = InstanceType<_StickyHeader>;

export type {
  _StickyHeader as StickyHeader,
  _StickyHeaderInstance as StickyHeaderInstance,
  _StickyHeaderProps as StickyHeaderProps,
};

declare global {
  namespace UniHelper {
    /** 吸顶布局容器 注意：暂时仅支持作为list-view、sticky-section的子节点, sticky-header不支持css样式！当一个容器视图设置多个sticky-header时，后一个sticky-header会停靠在前一个sticky-header的末尾处。属性 */
    export type StickyHeaderProps = _StickyHeaderProps;
    /**
     * 吸顶布局容器 注意：暂时仅支持作为list-view、sticky-section的子节点, sticky-header不支持css样式！当一个容器视图设置多个sticky-header时，后一个sticky-header会停靠在前一个sticky-header的末尾处。
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/sticky-header.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type StickyHeader = _StickyHeader;
    /** 吸顶布局容器 注意：暂时仅支持作为list-view、sticky-section的子节点, sticky-header不支持css样式！当一个容器视图设置多个sticky-header时，后一个sticky-header会停靠在前一个sticky-header的末尾处。实例 */
    export type StickyHeaderInstance = _StickyHeaderInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 吸顶布局容器 注意：暂时仅支持作为list-view、sticky-section的子节点, sticky-header不支持css样式！当一个容器视图设置多个sticky-header时，后一个sticky-header会停靠在前一个sticky-header的末尾处。
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/sticky-header.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "sticky-header": _StickyHeader;
  }
}
