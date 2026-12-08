import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/vertical-drag-gesture-handler.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _VerticalDragGestureHandlerProps = CommonProps &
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

type _VerticalDragGestureHandler =
  DefineComponent<_VerticalDragGestureHandlerProps>;

/** VerticalDragGestureHandler 实例 */
type _VerticalDragGestureHandlerInstance =
  InstanceType<_VerticalDragGestureHandler>;

export type {
  _VerticalDragGestureHandler as VerticalDragGestureHandler,
  _VerticalDragGestureHandlerInstance as VerticalDragGestureHandlerInstance,
  _VerticalDragGestureHandlerProps as VerticalDragGestureHandlerProps,
};

declare global {
  namespace UniHelper {
    /** VerticalDragGestureHandler 属性 */
    export type VerticalDragGestureHandlerProps =
      _VerticalDragGestureHandlerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/vertical-drag-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type VerticalDragGestureHandler = _VerticalDragGestureHandler;
    /** VerticalDragGestureHandler 实例 */
    export type VerticalDragGestureHandlerInstance =
      _VerticalDragGestureHandlerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/vertical-drag-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "vertical-drag-gesture-handler": _VerticalDragGestureHandler;
  }
}
