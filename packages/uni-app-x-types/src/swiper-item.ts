import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * swiper的唯一合法子组件。每个swiper-item代表一个滑块。宽高自动设置为100%
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/swiper-item.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _SwiperItemProps = CommonProps;

type _SwiperItem = DefineComponent<_SwiperItemProps>;

/** swiper的唯一合法子组件。每个swiper-item代表一个滑块。宽高自动设置为100%实例 */
type _SwiperItemInstance = InstanceType<_SwiperItem>;

export type {
  _SwiperItem as SwiperItem,
  _SwiperItemInstance as SwiperItemInstance,
  _SwiperItemProps as SwiperItemProps,
};

declare global {
  namespace UniHelper {
    /** swiper的唯一合法子组件。每个swiper-item代表一个滑块。宽高自动设置为100%属性 */
    export type SwiperItemProps = _SwiperItemProps;
    /**
     * swiper的唯一合法子组件。每个swiper-item代表一个滑块。宽高自动设置为100%
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/swiper-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type SwiperItem = _SwiperItem;
    /** swiper的唯一合法子组件。每个swiper-item代表一个滑块。宽高自动设置为100%实例 */
    export type SwiperItemInstance = _SwiperItemInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * swiper的唯一合法子组件。每个swiper-item代表一个滑块。宽高自动设置为100%
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/swiper-item.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "swiper-item": _SwiperItem;
  }
}
