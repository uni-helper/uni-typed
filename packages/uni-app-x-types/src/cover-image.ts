import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 覆盖在原生组件之上的图片视图，可覆盖的原生组件同cover-view，支持嵌套在cover-view里。
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/cover-image.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _CoverImageProps = CommonProps;

type _CoverImage = DefineComponent<_CoverImageProps>;

/** 覆盖在原生组件之上的图片视图，可覆盖的原生组件同cover-view，支持嵌套在cover-view里。实例 */
type _CoverImageInstance = InstanceType<_CoverImage>;

export type {
  _CoverImage as CoverImage,
  _CoverImageInstance as CoverImageInstance,
  _CoverImageProps as CoverImageProps,
};

declare global {
  namespace UniHelper {
    /** 覆盖在原生组件之上的图片视图，可覆盖的原生组件同cover-view，支持嵌套在cover-view里。属性 */
    export type CoverImageProps = _CoverImageProps;
    /**
     * 覆盖在原生组件之上的图片视图，可覆盖的原生组件同cover-view，支持嵌套在cover-view里。
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/cover-image.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type CoverImage = _CoverImage;
    /** 覆盖在原生组件之上的图片视图，可覆盖的原生组件同cover-view，支持嵌套在cover-view里。实例 */
    export type CoverImageInstance = _CoverImageInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 覆盖在原生组件之上的图片视图，可覆盖的原生组件同cover-view，支持嵌套在cover-view里。
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/cover-image.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "cover-image": _CoverImage;
  }
}
