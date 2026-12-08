import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/store-product.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _StoreProductProps = CommonProps &
  Partial<{
    /**
     * 小店appid。获取方式： 小店后台 - 店铺管理 - 基础信息 - 账号信息 - 微信小店ID。
     */
    appid: string;
    /**
     * 商品id。获取小店商品id，可以通过API获取( 参考链接 )或通过 小店后台 - 商品管理 - 商品列表 - 规格/编码获取。
     */
    productId: string;
    /**
     * 带货商品跟佣信息。若需要商品售卖时使用小店优选联盟带货跟佣功能，可以通过API获取带货商品跟佣信息( 参考链接 )。
     */
    productPromotionLink: string;
  }>;

type _StoreProduct = DefineComponent<_StoreProductProps>;

/** StoreProduct 实例 */
type _StoreProductInstance = InstanceType<_StoreProduct>;

export type {
  _StoreProduct as StoreProduct,
  _StoreProductInstance as StoreProductInstance,
  _StoreProductProps as StoreProductProps,
};

declare global {
  namespace UniHelper {
    /** StoreProduct 属性 */
    export type StoreProductProps = _StoreProductProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/store-product.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type StoreProduct = _StoreProduct;
    /** StoreProduct 实例 */
    export type StoreProductInstance = _StoreProductInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/store-product.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "store-product": _StoreProduct;
  }
}
