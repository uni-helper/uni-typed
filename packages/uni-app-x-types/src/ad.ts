import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 广告
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/ad.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _AdProps = CommonProps;

type _Ad = DefineComponent<_AdProps>;

/** 广告实例 */
type _AdInstance = InstanceType<_Ad>;

export type { _Ad as Ad, _AdInstance as AdInstance, _AdProps as AdProps };

declare global {
  namespace UniHelper {
    /** 广告属性 */
    export type AdProps = _AdProps;
    /**
     * 广告
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/ad.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Ad = _Ad;
    /** 广告实例 */
    export type AdInstance = _AdInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 广告
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/ad.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    ad: _Ad;
  }
}
