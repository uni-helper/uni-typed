import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-fab-button.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniFabButtonProps = CommonProps &
  Partial<{
    /**
     * 加号图标的自定义样式类，用于调整加号颜色、尺寸等样式
     *
     * 默认为 ""
     */
    plusClass?: string;
    /**
     * 触发 click 事件
     */
    onClick?: (event: any) => void;
  }>;
type _UniFabButton = DefineComponent<_UniFabButtonProps>;
/** UniFabButton 实例 */
type _UniFabButtonInstance = InstanceType<_UniFabButton>;

export type {
  _UniFabButton as UniFabButton,
  _UniFabButtonInstance as UniFabButtonInstance,
  _UniFabButtonProps as UniFabButtonProps,
};

declare global {
  namespace UniHelper {
    /** UniFabButton 属性 */
    export type UniFabButtonProps = _UniFabButtonProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-fab-button.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniFabButton = _UniFabButton;
    /** UniFabButton 实例 */
    export type UniFabButtonInstance = _UniFabButtonInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-fab-button.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-fab-button": _UniFabButton;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-fab-button.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-fab-button": _UniFabButtonProps;
    }
  }
}
