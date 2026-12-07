import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-icons.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniIconsProps = CommonProps &
  Partial<{
    /**
     * 图标名称，取值范围见 icons.ts 导出的 IconsType，未传入或取值不存在时不显示图标
     *
     * 默认为 ""
     */
    type?: any;
  }>;
type _UniIcons = DefineComponent<_UniIconsProps>;
/** UniIcons 实例 */
type _UniIconsInstance = InstanceType<_UniIcons>;

export type {
  _UniIcons as UniIcons,
  _UniIconsInstance as UniIconsInstance,
  _UniIconsProps as UniIconsProps,
};

declare global {
  namespace UniHelper {
    /** UniIcons 属性 */
    export type UniIconsProps = _UniIconsProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-icons.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniIcons = _UniIcons;
    /** UniIcons 实例 */
    export type UniIconsInstance = _UniIconsInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-icons.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-icons": _UniIcons;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-icons.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-icons": _UniIconsProps;
    }
  }
}
