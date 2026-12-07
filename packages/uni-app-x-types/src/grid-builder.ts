import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-builder.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _GridBuilderProps = CommonProps;

type _GridBuilder = DefineComponent<_GridBuilderProps>;

/** GridBuilder 实例 */
type _GridBuilderInstance = InstanceType<_GridBuilder>;

export type {
  _GridBuilder as GridBuilder,
  _GridBuilderInstance as GridBuilderInstance,
  _GridBuilderProps as GridBuilderProps,
};

declare global {
  namespace UniHelper {
    /** GridBuilder 属性 */
    export type GridBuilderProps = _GridBuilderProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-builder.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type GridBuilder = _GridBuilder;
    /** GridBuilder 实例 */
    export type GridBuilderInstance = _GridBuilderInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/grid-builder.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "grid-builder": _GridBuilder;
  }
}
