import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/horizontal-drag-gesture-handler.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _HorizontalDragGestureHandlerProps = CommonProps &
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

type _HorizontalDragGestureHandler =
  DefineComponent<_HorizontalDragGestureHandlerProps>;

/** HorizontalDragGestureHandler 实例 */
type _HorizontalDragGestureHandlerInstance =
  InstanceType<_HorizontalDragGestureHandler>;

export type {
  _HorizontalDragGestureHandler as HorizontalDragGestureHandler,
  _HorizontalDragGestureHandlerInstance as HorizontalDragGestureHandlerInstance,
  _HorizontalDragGestureHandlerProps as HorizontalDragGestureHandlerProps,
};

declare global {
  namespace UniHelper {
    /** HorizontalDragGestureHandler 属性 */
    export type HorizontalDragGestureHandlerProps =
      _HorizontalDragGestureHandlerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/horizontal-drag-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type HorizontalDragGestureHandler = _HorizontalDragGestureHandler;
    /** HorizontalDragGestureHandler 实例 */
    export type HorizontalDragGestureHandlerInstance =
      _HorizontalDragGestureHandlerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/horizontal-drag-gesture-handler.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "horizontal-drag-gesture-handler": _HorizontalDragGestureHandler;
  }
}
