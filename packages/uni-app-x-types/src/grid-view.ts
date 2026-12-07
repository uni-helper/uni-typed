import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _GridViewProps = CommonProps;

type _GridView = DefineComponent<_GridViewProps>;

/** GridView 实例 */
type _GridViewInstance = InstanceType<_GridView>;

export type {
  _GridView as GridView,
  _GridViewInstance as GridViewInstance,
  _GridViewProps as GridViewProps,
};

declare global {
  namespace UniHelper {
    /** GridView 属性 */
    export type GridViewProps = _GridViewProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type GridView = _GridView;
    /** GridView 实例 */
    export type GridViewInstance = _GridViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "grid-view": _GridView;
  }
}
