import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/long-press-gesture-handler.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _LongPressGestureHandlerProps = CommonProps &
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

type _LongPressGestureHandler = DefineComponent<_LongPressGestureHandlerProps>;

/** LongPressGestureHandler 实例 */
type _LongPressGestureHandlerInstance = InstanceType<_LongPressGestureHandler>;

export type {
  _LongPressGestureHandler as LongPressGestureHandler,
  _LongPressGestureHandlerInstance as LongPressGestureHandlerInstance,
  _LongPressGestureHandlerProps as LongPressGestureHandlerProps,
};

declare global {
  namespace UniHelper {
    /** LongPressGestureHandler 属性 */
    export type LongPressGestureHandlerProps = _LongPressGestureHandlerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/long-press-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type LongPressGestureHandler = _LongPressGestureHandler;
    /** LongPressGestureHandler 实例 */
    export type LongPressGestureHandlerInstance =
      _LongPressGestureHandlerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/long-press-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "long-press-gesture-handler": _LongPressGestureHandler;
  }
}
