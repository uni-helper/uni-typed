import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/channel-live.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _ChannelLiveProps = CommonProps &
  Partial<{
    /**
     * 视频 feedId。
     */
    feedId: string;
    /**
     * 视频号 id，以“sph”开头的id，可在视频号助手获取。视频号必须与当前小程序相同主体。
     */
    finderUserName: string;
  }>;

type _ChannelLive = DefineComponent<_ChannelLiveProps>;

/** ChannelLive 实例 */
type _ChannelLiveInstance = InstanceType<_ChannelLive>;

export type {
  _ChannelLive as ChannelLive,
  _ChannelLiveInstance as ChannelLiveInstance,
  _ChannelLiveProps as ChannelLiveProps,
};

declare global {
  namespace UniHelper {
    /** ChannelLive 属性 */
    export type ChannelLiveProps = _ChannelLiveProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/channel-live.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type ChannelLive = _ChannelLive;
    /** ChannelLive 实例 */
    export type ChannelLiveInstance = _ChannelLiveInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/channel-live.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "channel-live": _ChannelLive;
  }
}
