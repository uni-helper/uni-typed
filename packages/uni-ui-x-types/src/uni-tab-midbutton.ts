import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab-midbutton.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniTabMidbuttonProps = CommonProps &
  Partial<{
    /**
     * 中间按钮宽度，单位 px
     *
     * 默认为 90
     */
    width?: number;
    /**
     * 中间按钮高度，单位 px
     *
     * 默认为 90
     */
    height?: number;
  }>;
type _UniTabMidbutton = DefineComponent<_UniTabMidbuttonProps>;
/** UniTabMidbutton 实例 */
type _UniTabMidbuttonInstance = InstanceType<_UniTabMidbutton>;

export type {
  _UniTabMidbutton as UniTabMidbutton,
  _UniTabMidbuttonInstance as UniTabMidbuttonInstance,
  _UniTabMidbuttonProps as UniTabMidbuttonProps,
};

declare global {
  namespace UniHelper {
    /** UniTabMidbutton 属性 */
    export type UniTabMidbuttonProps = _UniTabMidbuttonProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab-midbutton.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniTabMidbutton = _UniTabMidbutton;
    /** UniTabMidbutton 实例 */
    export type UniTabMidbuttonInstance = _UniTabMidbuttonInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab-midbutton.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-tab-midbutton": _UniTabMidbutton;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab-midbutton.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-tab-midbutton": _UniTabMidbuttonProps;
    }
  }
}
