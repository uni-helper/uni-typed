import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-nav-bar.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniNavBarProps = CommonProps &
  Partial<{
    /**
     * 是否隐藏默认的返回箭头。为 true 时需要通过 left 插槽自定义返回按钮
     *
     * 默认为 false
     */
    hideDefaultBack?: boolean;
    /**
     * 导航栏中间显示的标题文字，若使用 mid 插槽则该属性无效
     *
     * 默认为 ""
     */
    title?: string;
    /**
     * 导航栏前景色（文字和返回箭头颜色）。非小程序端未传入时会自动读取 pageStyle 的 navigationBarTextStyle
     *
     * 默认为 ""
     */
    navigationBarTextStyle?: any;
    /**
     * 左侧区域的自定义样式类
     *
     * 默认为 ""
     */
    leftClass?: string;
    /**
     * 中间区域的自定义样式类
     *
     * 默认为 ""
     */
    midClass?: string;
    /**
     * 右侧区域的自定义样式类
     *
     * 默认为 ""
     */
    rightClass?: string;
  }>;
type _UniNavBar = DefineComponent<_UniNavBarProps>;
/** UniNavBar 实例 */
type _UniNavBarInstance = InstanceType<_UniNavBar>;

export type {
  _UniNavBar as UniNavBar,
  _UniNavBarInstance as UniNavBarInstance,
  _UniNavBarProps as UniNavBarProps,
};

declare global {
  namespace UniHelper {
    /** UniNavBar 属性 */
    export type UniNavBarProps = _UniNavBarProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-nav-bar.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniNavBar = _UniNavBar;
    /** UniNavBar 实例 */
    export type UniNavBarInstance = _UniNavBarInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-nav-bar.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-nav-bar": _UniNavBar;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-nav-bar.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-nav-bar": _UniNavBarProps;
    }
  }
}
