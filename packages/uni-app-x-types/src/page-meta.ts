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
type _PageMetaProps = CommonProps &
  Partial<{
    /**
     * 下拉背景字体、loading 图的样式，仅支持 dark 和 light。
     */
    backgroundTextStyle: string;
    /**
     * 窗口的背景色，必须为十六进制颜色值。
     */
    backgroundColor: string;
    /**
     * 顶部窗口的背景色，必须为十六进制颜色值，仅 iOS(uni-app) 支持。
     */
    backgroundColorTop: string;
    /**
     * 底部窗口的背景色，必须为十六进制颜色值，仅 iOS(uni-app) 支持。
     */
    backgroundColorBottom: string;
    /**
     * 滚动位置，可以使用 px 或者 rpx 为单位，在被设置时，页面会滚动到对应位置（WebView 特有属性）。
     */
    scrollTop: string;
    /**
     * 滚动动画时长（WebView 特有属性）。
     */
    scrollDuration: number;
    /**
     * 页面根节点样式，页面根节点是所有页面节点的祖先节点，相当于 HTML 中的 body 节点。
     */
    pageStyle: string;
    /**
     * 页面的根字体大小，页面中的所有 rem 单位，将使用这个字体大小作为参考值，即 1rem 等于这个字体大小。
     */
    rootFontSize: string;
    /**
     * 页面内容的背景色，用于页面中的空白部分和页面大小变化 resize 动画期间的临时空闲区域。
     */
    rootBackgroundColor: string;
    /**
     * 页面 page 的字体大小，可以设置为 system ，表示使用当前用户设置的微信字体大小。
     */
    pageFontSize: string;
    /**
     * 页面的方向，可为 auto portrait 或 landscape。
     */
    pageOrientation: string;
  }>;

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
