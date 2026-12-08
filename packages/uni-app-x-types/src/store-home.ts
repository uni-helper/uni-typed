import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/store-home.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _StoreHomeProps = CommonProps &
  Partial<{
    /**
     * 小店appid。获取方式： 小店后台 - 店铺管理 - 基础信息 - 账号信息 - 微信小店ID。
     */
    appid: string;
  }>;

type _StoreHome = DefineComponent<_StoreHomeProps>;

/** StoreHome 实例 */
type _StoreHomeInstance = InstanceType<_StoreHome>;

export type {
  _StoreHome as StoreHome,
  _StoreHomeInstance as StoreHomeInstance,
  _StoreHomeProps as StoreHomeProps,
};

declare global {
  namespace UniHelper {
    /** StoreHome 属性 */
    export type StoreHomeProps = _StoreHomeProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/store-home.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type StoreHome = _StoreHome;
    /** StoreHome 实例 */
    export type StoreHomeInstance = _StoreHomeInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/store-home.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "store-home": _StoreHome;
  }
}
