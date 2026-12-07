import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-backarrow-circle.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniBackarrowCircleProps = CommonProps &
  Partial<{
    /**
     * 点击后是否自动调用 uni.navigateBack({}) 返回上一页
     *
     * 默认为 false
     */
    autoBack?: boolean;
    /**
     * 仅 iOS 使用 glass-effect-view 液态玻璃背景，并启用按下交互效果
     *
     * 默认为 false
     */
    iosGlass?: boolean;
    /**
     * 触发 click 事件
     */
    onClick?: () => void;
  }>;
type _UniBackarrowCircle = DefineComponent<_UniBackarrowCircleProps>;
/** UniBackarrowCircle 实例 */
type _UniBackarrowCircleInstance = InstanceType<_UniBackarrowCircle>;

export type {
  _UniBackarrowCircle as UniBackarrowCircle,
  _UniBackarrowCircleInstance as UniBackarrowCircleInstance,
  _UniBackarrowCircleProps as UniBackarrowCircleProps,
};

declare global {
  namespace UniHelper {
    /** UniBackarrowCircle 属性 */
    export type UniBackarrowCircleProps = _UniBackarrowCircleProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-backarrow-circle.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniBackarrowCircle = _UniBackarrowCircle;
    /** UniBackarrowCircle 实例 */
    export type UniBackarrowCircleInstance = _UniBackarrowCircleInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-backarrow-circle.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-backarrow-circle": _UniBackarrowCircle;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-backarrow-circle.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-backarrow-circle": _UniBackarrowCircleProps;
    }
  }
}
