import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/force-press-gesture-handler.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ForcePressGestureHandlerProps = CommonProps &
  Partial<{
    /**
     * 声明手势协商时的组件标识。
     */
    tag: string;
    /**
     * 声明可同时触发的手势节点。
     */
    simultaneousHandlers: string[];
    /**
     * 代理的原生节点类型。
     */
    nativeView: string;
  }>;

type _ForcePressGestureHandler =
  DefineComponent<_ForcePressGestureHandlerProps>;

/** ForcePressGestureHandler 实例 */
type _ForcePressGestureHandlerInstance =
  InstanceType<_ForcePressGestureHandler>;

export type {
  _ForcePressGestureHandler as ForcePressGestureHandler,
  _ForcePressGestureHandlerInstance as ForcePressGestureHandlerInstance,
  _ForcePressGestureHandlerProps as ForcePressGestureHandlerProps,
};

declare global {
  namespace UniHelper {
    /** ForcePressGestureHandler 属性 */
    export type ForcePressGestureHandlerProps = _ForcePressGestureHandlerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/force-press-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type ForcePressGestureHandler = _ForcePressGestureHandler;
    /** ForcePressGestureHandler 实例 */
    export type ForcePressGestureHandlerInstance =
      _ForcePressGestureHandlerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/force-press-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "force-press-gesture-handler": _ForcePressGestureHandler;
  }
}
