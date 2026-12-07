import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/ad-custom.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _AdCustomProps = CommonProps;

type _AdCustom = DefineComponent<_AdCustomProps>;

/** AdCustom 实例 */
type _AdCustomInstance = InstanceType<_AdCustom>;

export type {
  _AdCustom as AdCustom,
  _AdCustomInstance as AdCustomInstance,
  _AdCustomProps as AdCustomProps,
};

declare global {
  namespace UniHelper {
    /** AdCustom 属性 */
    export type AdCustomProps = _AdCustomProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/ad-custom.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type AdCustom = _AdCustom;
    /** AdCustom 实例 */
    export type AdCustomInstance = _AdCustomInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/ad-custom.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "ad-custom": _AdCustom;
  }
}
