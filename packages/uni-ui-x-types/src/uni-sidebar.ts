import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-sidebar.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniSidebarProps = CommonProps &
  Partial<{
    /**
     * 导航数据，数组每一项与目标列表中的分段按索引一一对应
     */
    list?: string[];
    /**
     * 当前高亮索引。传入时为受控模式（推荐搭配 v-model:current-index），
     */
    currentIndex?: number;
    /**
     * 触发 select 事件
     */
    onSelect?: (index: number, item: string) => void;
  }>;
type _UniSidebar = DefineComponent<_UniSidebarProps>;
/** UniSidebar 实例 */
type _UniSidebarInstance = InstanceType<_UniSidebar>;

export type {
  _UniSidebar as UniSidebar,
  _UniSidebarInstance as UniSidebarInstance,
  _UniSidebarProps as UniSidebarProps,
};

declare global {
  namespace UniHelper {
    /** UniSidebar 属性 */
    export type UniSidebarProps = _UniSidebarProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-sidebar.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniSidebar = _UniSidebar;
    /** UniSidebar 实例 */
    export type UniSidebarInstance = _UniSidebarInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-sidebar.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-sidebar": _UniSidebar;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-sidebar.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-sidebar": _UniSidebarProps;
    }
  }
}
