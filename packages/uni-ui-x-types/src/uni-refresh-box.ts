import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-refresh-box.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniRefreshBoxProps = CommonProps &
  Partial<{
    /**
     * 当前下拉距离（px），通常由外部 scroll-view 的 refresher 状态传入
     *
     * 默认为 0
     */
    pullingDistance?: number;
    /**
     * 是否正在刷新中，外部控制；为 true 时显示 loading 动画
     *
     * 默认为 false
     */
    refreshing?: boolean;
    /**
     * 触发刷新的下拉阈值（px），下拉距离超过该值时进入“松手刷新”状态
     *
     * 默认为 45
     */
    threshold?: number;
    /**
     * 下拉过程中（未达到阈值）显示的提示文字
     *
     * 默认为 "下拉刷新"
     */
    pullingText?: string;
    /**
     * 下拉超过阈值后显示的提示文字
     *
     * 默认为 "松手刷新"
     */
    loosingText?: string;
    /**
     * 刷新中显示的提示文字
     *
     * 默认为 "正在刷新"
     */
    loadingText?: string;
    /**
     * 刷新完成瞬间显示的提示文字，为空则不展示
     *
     * 默认为 ""
     */
    completeText?: string;
    /**
     * 提示文字的自定义样式类
     *
     * 默认为 ""
     */
    textClass?: string;
    /**
     * loading 图标的自定义样式类
     *
     * 默认为 ""
     */
    loadingClass?: string;
  }>;
type _UniRefreshBox = DefineComponent<_UniRefreshBoxProps>;
/** UniRefreshBox 实例 */
type _UniRefreshBoxInstance = InstanceType<_UniRefreshBox>;

export type {
  _UniRefreshBox as UniRefreshBox,
  _UniRefreshBoxInstance as UniRefreshBoxInstance,
  _UniRefreshBoxProps as UniRefreshBoxProps,
};

declare global {
  namespace UniHelper {
    /** UniRefreshBox 属性 */
    export type UniRefreshBoxProps = _UniRefreshBoxProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-refresh-box.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniRefreshBox = _UniRefreshBox;
    /** UniRefreshBox 实例 */
    export type UniRefreshBoxInstance = _UniRefreshBoxInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-refresh-box.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-refresh-box": _UniRefreshBox;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-refresh-box.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-refresh-box": _UniRefreshBoxProps;
    }
  }
}
