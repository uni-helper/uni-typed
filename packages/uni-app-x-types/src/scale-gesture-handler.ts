import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/scale-gesture-handler.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ScaleGestureHandlerProps = CommonProps &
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

type _ScaleGestureHandler = DefineComponent<_ScaleGestureHandlerProps>;

/** ScaleGestureHandler 实例 */
type _ScaleGestureHandlerInstance = InstanceType<_ScaleGestureHandler>;

export type {
  _ScaleGestureHandler as ScaleGestureHandler,
  _ScaleGestureHandlerInstance as ScaleGestureHandlerInstance,
  _ScaleGestureHandlerProps as ScaleGestureHandlerProps,
};

declare global {
  namespace UniHelper {
    /** ScaleGestureHandler 属性 */
    export type ScaleGestureHandlerProps = _ScaleGestureHandlerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/scale-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type ScaleGestureHandler = _ScaleGestureHandler;
    /** ScaleGestureHandler 实例 */
    export type ScaleGestureHandlerInstance = _ScaleGestureHandlerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/scale-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "scale-gesture-handler": _ScaleGestureHandler;
  }
}
