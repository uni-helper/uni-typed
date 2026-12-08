import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/double-tap-gesture-handler.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _DoubleTapGestureHandlerProps = CommonProps &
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

type _DoubleTapGestureHandler = DefineComponent<_DoubleTapGestureHandlerProps>;

/** DoubleTapGestureHandler 实例 */
type _DoubleTapGestureHandlerInstance = InstanceType<_DoubleTapGestureHandler>;

export type {
  _DoubleTapGestureHandler as DoubleTapGestureHandler,
  _DoubleTapGestureHandlerInstance as DoubleTapGestureHandlerInstance,
  _DoubleTapGestureHandlerProps as DoubleTapGestureHandlerProps,
};

declare global {
  namespace UniHelper {
    /** DoubleTapGestureHandler 属性 */
    export type DoubleTapGestureHandlerProps = _DoubleTapGestureHandlerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/double-tap-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type DoubleTapGestureHandler = _DoubleTapGestureHandler;
    /** DoubleTapGestureHandler 实例 */
    export type DoubleTapGestureHandlerInstance =
      _DoubleTapGestureHandlerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/double-tap-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "double-tap-gesture-handler": _DoubleTapGestureHandler;
  }
}
