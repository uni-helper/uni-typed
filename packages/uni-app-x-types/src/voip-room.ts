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
type _VoipRoomProps = CommonProps &
  Partial<{
    /**
     * 进入房间用户的 openid。
     */
    openid: string;
    /**
     * 对话窗口类型。
     *
     * camera 自身传入 camera。
     *
     * video 其他用户传入 video。
     */
    mode: "camera" | "video";
    /**
     * 摄像头方向，仅在 mode 为 camera 时有效。
     *
     * front 前置。
     *
     * back 后置。
     */
    devicePosition: "front" | "back";
    /**
     * 画面与容器比例不一致时，画面的表现形式。
     *
     * fill 填充。
     *
     * contain 包含。
     *
     * cover 覆盖，安卓暂未支持，iOS 生效。
     */
    objectFit: "fill" | "contain" | "cover";
  }>;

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
