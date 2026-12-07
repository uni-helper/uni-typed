import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/voip-room.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _VoipRoomProps = CommonProps;

type _VoipRoom = DefineComponent<_VoipRoomProps>;

/** VoipRoom 实例 */
type _VoipRoomInstance = InstanceType<_VoipRoom>;

export type {
  _VoipRoom as VoipRoom,
  _VoipRoomInstance as VoipRoomInstance,
  _VoipRoomProps as VoipRoomProps,
};

declare global {
  namespace UniHelper {
    /** VoipRoom 属性 */
    export type VoipRoomProps = _VoipRoomProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/voip-room.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type VoipRoom = _VoipRoom;
    /** VoipRoom 实例 */
    export type VoipRoomInstance = _VoipRoomInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/voip-room.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "voip-room": _VoipRoom;
  }
}
