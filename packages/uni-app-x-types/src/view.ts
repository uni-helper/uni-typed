import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 基本视图容器
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ViewProps = CommonProps &
  Partial<{
    /**
     * 指定按下去的样式类。当 hover-class="none" 时，没有点击态效果
     *
     * 默认为 "none"
     */
    hoverClass: string;
    /**
     * 指定是否阻止本节点的祖先节点出现点击态(祖先节点：指根节点到该节点路径上的所有节点都是这个节点的祖先节点)
     *
     * 默认为 false
     */
    hoverStopPropagation: boolean;
    /**
     * 按住后多久出现点击态，单位毫秒
     *
     * 默认为 50
     */
    hoverStartTime: number;
    /**
     * 手指松开后点击态保留时间，单位毫秒
     *
     * 默认为 400
     */
    hoverStayTime: number;
    /**
     * 是否拍平组件
     *
     * 默认为 false
     */
    flatten: boolean;
  }>;

type _View = DefineComponent<_ViewProps>;

/** 基本视图容器实例 */
type _ViewInstance = InstanceType<_View>;

export type {
  _View as View,
  _ViewInstance as ViewInstance,
  _ViewProps as ViewProps,
};

declare global {
  namespace UniHelper {
    /** 基本视图容器属性 */
    export type ViewProps = _ViewProps;
    /**
     * 基本视图容器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type View = _View;
    /** 基本视图容器实例 */
    export type ViewInstance = _ViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 基本视图容器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    view: _View;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 基本视图容器
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/view.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      view: _ViewProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 基本视图容器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    view: _ViewProps;
  }
}
