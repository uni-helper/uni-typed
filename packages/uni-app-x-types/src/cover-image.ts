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
type _CoverImageProps = CommonProps &
  Partial<{
    /**
     * 图标路径，支持临时路径、网络地址（1.6.0起支持）。暂不支持base64格式。
     */
    src: string;
    /**
     * 格式固定为 https://servicewechat.com/{appid}/{version}/page-frame.html ，其中 {appid} 为小程序的 appid，{version} 为小程序的版本号，版本号为 0 表示为开发版、体验版以及审核版本，版本号为 devtools 表示为开发者工具，其余为正式版本。
     *
     * origin 发送完整的referrer。
     *
     * no-referrer 不发送。
     */
    referrerPolicy: "origin" | "no-referrer";
  }>;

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
