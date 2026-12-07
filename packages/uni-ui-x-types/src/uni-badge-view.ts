import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-badge-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniBadgeViewProps = CommonProps &
  Partial<{
    /**
     * badge 的内容。为 "0" 时不显示 badge；为空字符串时显示圆点；有文字则显示文字
     *
     * 默认为 ""
     */
    text?: string;
    /**
     * badge 的内联样式，用于覆盖内置 style
     *
     * 默认为 ""
     */
    badgeStyle?: string;
    /**
     * badge 的样式类，用于覆盖内置 class
     *
     * 默认为 ""
     */
    badgeClass?: any;
    /**
     * 当有 slot 内容时，即使 text 为 "0" 也保留包裹层（badge-wrap），避免多个子 slot 时 flex 方向错乱
     *
     * 默认为 false
     */
    alwaysWrapWithContent?: boolean;
  }>;
type _UniBadgeView = DefineComponent<_UniBadgeViewProps>;
/** UniBadgeView 实例 */
type _UniBadgeViewInstance = InstanceType<_UniBadgeView>;

export type {
  _UniBadgeView as UniBadgeView,
  _UniBadgeViewInstance as UniBadgeViewInstance,
  _UniBadgeViewProps as UniBadgeViewProps,
};

declare global {
  namespace UniHelper {
    /** UniBadgeView 属性 */
    export type UniBadgeViewProps = _UniBadgeViewProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-badge-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniBadgeView = _UniBadgeView;
    /** UniBadgeView 实例 */
    export type UniBadgeViewInstance = _UniBadgeViewInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-badge-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-badge-view": _UniBadgeView;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-badge-view.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-badge-view": _UniBadgeViewProps;
    }
  }
}
