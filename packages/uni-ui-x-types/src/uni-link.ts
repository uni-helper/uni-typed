import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-link.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniLinkProps = CommonProps &
  Partial<{
    /**
     * 链接地址，点击组件时要打开的 URL
     *
     * 默认为 ""
     */
    href?: string;
    /**
     * 打开方式。"_self" 在当前应用内置 webview 中打开；"_blank" 在外部浏览器中打开（小程序端会复制链接提示用户外部打开）
     *
     * 默认为 "_self"
     */
    target?: "_blank" | "_self";
    /**
     * `target="_blank"`失败时，可以通过本属性控制失败回退策略。"turn-self"使用_self方式打开；"copy-link-modal"复制链接并弹框提醒；"none"不回退，触发失败回调
     *
     * 默认为 "turn-self"
     */
    blankFallback?: "turn-self" | "copy-link-modal" | "none";
    /**
     * 触发 error 事件
     */
    onError?: (message: string) => void;
  }>;
type _UniLink = DefineComponent<_UniLinkProps>;
/** UniLink 实例 */
type _UniLinkInstance = InstanceType<_UniLink>;

export type {
  _UniLink as UniLink,
  _UniLinkInstance as UniLinkInstance,
  _UniLinkProps as UniLinkProps,
};

declare global {
  namespace UniHelper {
    /** UniLink 属性 */
    export type UniLinkProps = _UniLinkProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-link.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniLink = _UniLink;
    /** UniLink 实例 */
    export type UniLinkInstance = _UniLinkInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-link.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-link": _UniLink;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-link.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-link": _UniLinkProps;
    }
  }
}
