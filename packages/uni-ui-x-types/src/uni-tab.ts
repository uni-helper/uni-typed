import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniTabProps = CommonProps &
  Partial<{
    /**
     * 当前激活的选项卡索引
     */
    activeIndex?: number;
    /**
     * tab-content 的高度是否通到tab-bar下面
     */
    tabContentHeightFull?: boolean;
    /**
     * 触发 change 事件
     */
    onChange?: (index: number) => void;
  }>;
type _UniTab = DefineComponent<_UniTabProps>;
/** UniTab 实例 */
type _UniTabInstance = InstanceType<_UniTab>;

export type {
  _UniTab as UniTab,
  _UniTabInstance as UniTabInstance,
  _UniTabProps as UniTabProps,
};

declare global {
  namespace UniHelper {
    /** UniTab 属性 */
    export type UniTabProps = _UniTabProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniTab = _UniTab;
    /** UniTab 实例 */
    export type UniTabInstance = _UniTabInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-tab": _UniTab;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-tab.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-tab": _UniTabProps;
    }
  }
}
