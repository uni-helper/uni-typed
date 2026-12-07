import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/channel-video.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ChannelVideoProps = CommonProps;

type _ChannelVideo = DefineComponent<_ChannelVideoProps>;

/** ChannelVideo 实例 */
type _ChannelVideoInstance = InstanceType<_ChannelVideo>;

export type {
  _ChannelVideo as ChannelVideo,
  _ChannelVideoInstance as ChannelVideoInstance,
  _ChannelVideoProps as ChannelVideoProps,
};

declare global {
  namespace UniHelper {
    /** ChannelVideo 属性 */
    export type ChannelVideoProps = _ChannelVideoProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/channel-video.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type ChannelVideo = _ChannelVideo;
    /** ChannelVideo 实例 */
    export type ChannelVideoInstance = _ChannelVideoInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/channel-video.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "channel-video": _ChannelVideo;
  }
}
