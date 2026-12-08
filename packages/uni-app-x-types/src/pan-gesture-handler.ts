import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/pan-gesture-handler.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _PanGestureHandlerProps = CommonProps &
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

type _PanGestureHandler = DefineComponent<_PanGestureHandlerProps>;

/** PanGestureHandler 实例 */
type _PanGestureHandlerInstance = InstanceType<_PanGestureHandler>;

export type {
  _PanGestureHandler as PanGestureHandler,
  _PanGestureHandlerInstance as PanGestureHandlerInstance,
  _PanGestureHandlerProps as PanGestureHandlerProps,
};

declare global {
  namespace UniHelper {
    /** PanGestureHandler 属性 */
    export type PanGestureHandlerProps = _PanGestureHandlerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/pan-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type PanGestureHandler = _PanGestureHandler;
    /** PanGestureHandler 实例 */
    export type PanGestureHandlerInstance = _PanGestureHandlerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/pan-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "pan-gesture-handler": _PanGestureHandler;
  }
}
