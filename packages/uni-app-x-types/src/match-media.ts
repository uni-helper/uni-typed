import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * media query 匹配检测节点
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/match-media.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _MatchMediaProps = CommonProps &
  Partial<{
    /**
     * 页面宽度（px 为单位）。
     */
    width: string | number;
    /**
     * 页面最小宽度（px 为单位）。
     */
    minWidth: string | number;
    /**
     * 页面最大宽度（px 为单位）。
     */
    maxWidth: string | number;
    /**
     * 页面高度（px 为单位）。
     */
    height: string | number;
    /**
     * 页面最小高度（px 为单位）。
     */
    minHeight: string | number;
    /**
     * 页面最大高度（px 为单位）。
     */
    maxHeight: string | number;
    /**
     * 屏幕方向。
     *
     * portrait 竖屏。
     *
     * landscape 横屏。
     */
    orientation: "portrait" | "landscape";
  }>;

type _MatchMedia = DefineComponent<_MatchMediaProps>;

/** media query 匹配检测节点实例 */
type _MatchMediaInstance = InstanceType<_MatchMedia>;

export type {
  _MatchMedia as MatchMedia,
  _MatchMediaInstance as MatchMediaInstance,
  _MatchMediaProps as MatchMediaProps,
};

declare global {
  namespace UniHelper {
    /** media query 匹配检测节点属性 */
    export type MatchMediaProps = _MatchMediaProps;
    /**
     * media query 匹配检测节点
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/match-media.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type MatchMedia = _MatchMedia;
    /** media query 匹配检测节点实例 */
    export type MatchMediaInstance = _MatchMediaInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * media query 匹配检测节点
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/match-media.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "match-media": _MatchMedia;
  }
}
