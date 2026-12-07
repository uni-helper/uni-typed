import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-collapse-item.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniCollapseItemProps = CommonProps &
  Partial<{
    /**
     * 折叠项标题文字
     *
     * 默认为 ""
     */
    title?: string;
    /**
     * 是否默认展开
     *
     * 默认为 false
     */
    open?: boolean;
    /**
     * 是否禁用，禁用后点击标题不会展开或收起
     *
     * 默认为 false
     */
    disabled?: boolean;
    /**
     * 标题行（整行容器）的样式类
     *
     * 默认为 ""
     */
    titleWrapClass?: any;
    /**
     * 标题文字的基础样式类
     *
     * 默认为 ""
     */
    titleClass?: any;
    /**
     * 展开状态下叠加到标题文字的样式类
     *
     * 默认为 ""
     */
    titleOpenClass?: any;
    /**
     * 禁用状态下叠加到标题文字的样式类
     *
     * 默认为 ""
     */
    titleDisabledClass?: any;
    /**
     * 内容外层容器的样式类
     *
     * 默认为 ""
     */
    contentWrapClass?: any;
    /**
     * 箭头图标的基础样式类
     *
     * 默认为 ""
     */
    arrowClass?: any;
    /**
     * 展开状态下叠加到箭头图标的样式类
     *
     * 默认为 ""
     */
    arrowOpenClass?: any;
    /**
     * 禁用状态下叠加到箭头图标的样式类
     *
     * 默认为 ""
     */
    arrowDisabledClass?: any;
    /**
     * 触发 change 事件
     */
    onChange?: (open: boolean) => void;
  }>;
type _UniCollapseItem = DefineComponent<_UniCollapseItemProps>;
/** UniCollapseItem 实例 */
type _UniCollapseItemInstance = InstanceType<_UniCollapseItem>;

export type {
  _UniCollapseItem as UniCollapseItem,
  _UniCollapseItemInstance as UniCollapseItemInstance,
  _UniCollapseItemProps as UniCollapseItemProps,
};

declare global {
  namespace UniHelper {
    /** UniCollapseItem 属性 */
    export type UniCollapseItemProps = _UniCollapseItemProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-collapse-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniCollapseItem = _UniCollapseItem;
    /** UniCollapseItem 实例 */
    export type UniCollapseItemInstance = _UniCollapseItemInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-collapse-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-collapse-item": _UniCollapseItem;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-collapse-item.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-collapse-item": _UniCollapseItemProps;
    }
  }
}
