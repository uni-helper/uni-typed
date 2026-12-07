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
type _StoreProductProps = CommonProps;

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
