import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/tap-gesture-handler.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _TapGestureHandlerProps = CommonProps;

type _TapGestureHandler = DefineComponent<_TapGestureHandlerProps>;

/** TapGestureHandler 实例 */
type _TapGestureHandlerInstance = InstanceType<_TapGestureHandler>;

export type {
  _TapGestureHandler as TapGestureHandler,
  _TapGestureHandlerInstance as TapGestureHandlerInstance,
  _TapGestureHandlerProps as TapGestureHandlerProps,
};

declare global {
  namespace UniHelper {
    /** TapGestureHandler 属性 */
    export type TapGestureHandlerProps = _TapGestureHandlerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/tap-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type TapGestureHandler = _TapGestureHandler;
    /** TapGestureHandler 实例 */
    export type TapGestureHandlerInstance = _TapGestureHandlerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/tap-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "tap-gesture-handler": _TapGestureHandler;
  }
}
