import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-expandable-text.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniExpandableTextProps = CommonProps &
  Partial<{
    /**
     * 要显示的文本内容。
     *
     * 默认为 ""
     */
    text?: string;
    /**
     * 折叠状态下最多显示的行数。
     *
     * 默认为 1
     */
    lines?: number;
    /**
     * 是否以内联方式显示触发器。
     *
     * 默认为 false
     */
    inline?: boolean;
    /**
     * 展开状态下显示的文字，不传时根据应用语言使用默认文案。
     *
     * 默认为 根据应用语言，中文下为"全文"
     */
    expandText?: string;
    /**
     * 收起状态下显示的文字，不传时根据应用语言使用默认文案。
     *
     * 默认为 根据应用语言，中文下为"收起"
     */
    collapseText?: string;
    /**
     * 正文的 externalClass。
     *
     * 默认为 ""
     */
    textClass?: string;
    /**
     * 展开/收起触发器的 externalClass。
     *
     * 默认为 ""
     */
    triggerClass?: string;
    /**
     * 是否在展开状态下显示收起触发器。
     *
     * 默认为 true
     */
    showCollapse?: boolean;
    /**
     * 触发 change 事件
     */
    onChange?: (expanded: boolean) => void;
  }>;
type _UniExpandableText = DefineComponent<_UniExpandableTextProps>;
/** UniExpandableText 实例 */
type _UniExpandableTextInstance = InstanceType<_UniExpandableText>;

export type {
  _UniExpandableText as UniExpandableText,
  _UniExpandableTextInstance as UniExpandableTextInstance,
  _UniExpandableTextProps as UniExpandableTextProps,
};

declare global {
  namespace UniHelper {
    /** UniExpandableText 属性 */
    export type UniExpandableTextProps = _UniExpandableTextProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-expandable-text.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniExpandableText = _UniExpandableText;
    /** UniExpandableText 实例 */
    export type UniExpandableTextInstance = _UniExpandableTextInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-expandable-text.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-expandable-text": _UniExpandableText;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-expandable-text.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-expandable-text": _UniExpandableTextProps;
    }
  }
}
