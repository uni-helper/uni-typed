import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 可移动的视图容器，在页面中可以拖拽滑动
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/movable-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _MovableViewProps = CommonProps;

type _MovableView = DefineComponent<_MovableViewProps>;

/** 可移动的视图容器，在页面中可以拖拽滑动实例 */
type _MovableViewInstance = InstanceType<_MovableView>;

export type {
  _MovableView as MovableView,
  _MovableViewInstance as MovableViewInstance,
  _MovableViewProps as MovableViewProps,
};

declare global {
  namespace UniHelper {
    /** 可移动的视图容器，在页面中可以拖拽滑动属性 */
    export type MovableViewProps = _MovableViewProps;
    /**
     * 可移动的视图容器，在页面中可以拖拽滑动
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/movable-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type MovableView = _MovableView;
    /** 可移动的视图容器，在页面中可以拖拽滑动实例 */
    export type MovableViewInstance = _MovableViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 可移动的视图容器，在页面中可以拖拽滑动
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/movable-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "movable-view": _MovableView;
  }
}
