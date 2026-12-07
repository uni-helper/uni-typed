import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 页面元数据，用于设置页面的一些属性，如背景色、下拉刷新等
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/page-meta.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _PageMetaProps = CommonProps;

type _PageMeta = DefineComponent<_PageMetaProps>;

/** 页面元数据，用于设置页面的一些属性，如背景色、下拉刷新等实例 */
type _PageMetaInstance = InstanceType<_PageMeta>;

export type {
  _PageMeta as PageMeta,
  _PageMetaInstance as PageMetaInstance,
  _PageMetaProps as PageMetaProps,
};

declare global {
  namespace UniHelper {
    /** 页面元数据，用于设置页面的一些属性，如背景色、下拉刷新等属性 */
    export type PageMetaProps = _PageMetaProps;
    /**
     * 页面元数据，用于设置页面的一些属性，如背景色、下拉刷新等
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/page-meta.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type PageMeta = _PageMeta;
    /** 页面元数据，用于设置页面的一些属性，如背景色、下拉刷新等实例 */
    export type PageMetaInstance = _PageMetaInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 页面元数据，用于设置页面的一些属性，如背景色、下拉刷新等
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/page-meta.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "page-meta": _PageMeta;
  }
}
