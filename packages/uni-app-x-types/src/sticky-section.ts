import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 吸顶布局容器 注意：暂时仅支持作为list-view的子节点, sticky-section不支持css样式！
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/sticky-section.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _StickySectionProps = CommonProps &
  Partial<{
    /**
     * sticky-section元素重叠时是否继续上推
     *
     * 默认为 true
     */
    pushPinnedHeader: boolean;
    /**
     * sticky-section即使在视图外也预加载内容
     *
     * 默认为 false
     */
    preload: boolean;
    /**
     * 长度为 4 的数组，按 top、right、bottom、left 顺序指定内边距
     *
     * 默认为 \[0,0,0,0\]
     */
    padding: any;
  }>;

type _StickySection = DefineComponent<_StickySectionProps>;

/** 吸顶布局容器 注意：暂时仅支持作为list-view的子节点, sticky-section不支持css样式！实例 */
type _StickySectionInstance = InstanceType<_StickySection>;

export type {
  _StickySection as StickySection,
  _StickySectionInstance as StickySectionInstance,
  _StickySectionProps as StickySectionProps,
};

declare global {
  namespace UniHelper {
    /** 吸顶布局容器 注意：暂时仅支持作为list-view的子节点, sticky-section不支持css样式！属性 */
    export type StickySectionProps = _StickySectionProps;
    /**
     * 吸顶布局容器 注意：暂时仅支持作为list-view的子节点, sticky-section不支持css样式！
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/sticky-section.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type StickySection = _StickySection;
    /** 吸顶布局容器 注意：暂时仅支持作为list-view的子节点, sticky-section不支持css样式！实例 */
    export type StickySectionInstance = _StickySectionInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 吸顶布局容器 注意：暂时仅支持作为list-view的子节点, sticky-section不支持css样式！
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/sticky-section.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "sticky-section": _StickySection;
  }
}
