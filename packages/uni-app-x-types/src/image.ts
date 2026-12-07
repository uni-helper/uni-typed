import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";
import type { UniImageErrorEvent, UniImageLoadEvent } from "./events";

/**
 * 图片
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/image.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ImageProps = CommonProps &
  Partial<{
    /**
     * 图片资源地址
     */
    src: string;
    /**
     * 图片裁剪、缩放的模式
     *
     * 默认为 "scaleToFill"
     */
    mode: string;
    /**
     * 图片懒加载。只针对page与scroll-view下的image有效。 安卓默认懒加载不支持修改
     *
     * 默认为 false
     */
    lazyLoad: boolean;
    /**
     * 图片显示动画效果
     *
     * 默认为 false
     */
    fadeShow: boolean;
    /**
     * 是否支持 WebP 格式，web、app平台默认支持 WebP 格式，不支持本属性，无法关闭对 WebP 格式的解析。
     *
     * 默认为 true
     */
    webp: boolean;
    /**
     * 开启长按图片显示识别小程序码菜单
     *
     * 默认为 false
     */
    showMenuByLongpress: boolean;
    /**
     * 鼠标长按是否能拖动图片(仅H5平台)
     *
     * 默认为 false
     */
    draggable: boolean;
    /**
     * 是否拍平组件
     *
     * 默认为 false
     */
    flatten: boolean;
    /**
     * 图片加载错误时触发，event.detail = { errMsg }
     */
    onError?: (event: UniImageErrorEvent) => void;
    /**
     * 图片加载完成时触发，event.detail = { width: '图片宽度px', height: '图片高度px' }
     */
    onLoad?: (event: UniImageLoadEvent) => void;
  }>;

type _Image = DefineComponent<_ImageProps>;

/** 图片实例 */
type _ImageInstance = InstanceType<_Image>;

export type {
  _Image as Image,
  _ImageInstance as ImageInstance,
  _ImageProps as ImageProps,
};

declare global {
  namespace UniHelper {
    /** 图片属性 */
    export type ImageProps = _ImageProps;
    /**
     * 图片
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/image.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Image = _Image;
    /** 图片实例 */
    export type ImageInstance = _ImageInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 图片
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/image.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    image: _Image;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 图片
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/image.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      image: _ImageProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 图片
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/image.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    image: _ImageProps;
  }
}
