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
type _ChannelVideoProps = CommonProps &
  Partial<{
    /**
     * 仅视频号视频与小程序同主体时生效。若内嵌非同主体视频，请使用 feed-token。
     */
    feedId: string;
    /**
     * 视频号 id，以“sph”开头的id，可在视频号助手获取。视频号必须与当前小程序相同主体。
     */
    finderUserName: string;
    /**
     * 仅内嵌小程序非同主体视频号视频时使用，获取方式参考 本指引 。
     */
    feedToken: string;
    /**
     * 是否自动播放。仅视频号视频与小程序同主体时支持设置为 true。
     */
    autoplay: string;
    /**
     * 是否循环播放。
     */
    loop: boolean;
    /**
     * 是否静音播放。
     */
    muted: boolean;
    /**
     * 当视频大小与 video 容器大小不一致时，视频的表现形式。
     *
     * contain 包含。
     *
     * fill 填充。
     *
     * cover 覆盖。
     */
    objectFit: "contain" | "fill" | "cover";
  }>;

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
