import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab-item.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniTabItemProps = CommonProps &
  Partial<{
    /**
     * badge 的内容
     */
    badgeText?: string;
    /**
     * badge 的样式类
     */
    badgeClass?: any;
  }>;
type _UniTabItem = DefineComponent<_UniTabItemProps>;
/** UniTabItem 实例 */
type _UniTabItemInstance = InstanceType<_UniTabItem>;

export type {
  _UniTabItem as UniTabItem,
  _UniTabItemInstance as UniTabItemInstance,
  _UniTabItemProps as UniTabItemProps,
};

declare global {
  namespace UniHelper {
    /** UniTabItem 属性 */
    export type UniTabItemProps = _UniTabItemProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniTabItem = _UniTabItem;
    /** UniTabItem 实例 */
    export type UniTabItemInstance = _UniTabItemInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-tab-item": _UniTabItem;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab-item.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-tab-item": _UniTabItemProps;
    }
  }
}
