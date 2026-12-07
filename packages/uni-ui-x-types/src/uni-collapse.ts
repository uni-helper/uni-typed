import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-collapse.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniCollapseProps = CommonProps &
  Partial<{
    /**
     * 是否开启手风琴模式，开启后同一时间仅允许一个子项展开
     *
     * 默认为 true
     */
    accordion?: boolean;
  }>;
type _UniCollapse = DefineComponent<_UniCollapseProps>;
/** UniCollapse 实例 */
type _UniCollapseInstance = InstanceType<_UniCollapse>;

export type {
  _UniCollapse as UniCollapse,
  _UniCollapseInstance as UniCollapseInstance,
  _UniCollapseProps as UniCollapseProps,
};

declare global {
  namespace UniHelper {
    /** UniCollapse 属性 */
    export type UniCollapseProps = _UniCollapseProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-collapse.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniCollapse = _UniCollapse;
    /** UniCollapse 实例 */
    export type UniCollapseInstance = _UniCollapseInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-collapse.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-collapse": _UniCollapse;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-collapse.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-collapse": _UniCollapseProps;
    }
  }
}
