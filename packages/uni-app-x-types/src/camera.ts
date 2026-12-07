import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";
import type {
  UniCameraErrorEvent,
  UniCameraInitDoneEvent,
  UniCameraScanCodeEvent,
  UniCameraStopEvent,
} from "./events";

/**
 * 相机组件
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/camera.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _CameraProps = CommonProps &
  Partial<{
    /**
     * 闪光灯，值为auto, on, off, torch
     *
     * 默认为 "auto"
     */
    flash: "auto" | "on" | "off" | "torch";
    /**
     * 前置或后置，值为front, back
     *
     * 默认为 "back"
     */
    devicePosition: "back" | "front";
    /**
     * *(string)*应用模式，只在初始化时有效，不能动态变更
     *
     * 默认为 "normal"
     */
    mode: "normal" | "scanCode";
    /**
     * *(string)*分辨率，不支持动态修改
     *
     * 默认为 "medium"
     */
    resolution: "low" | "medium" | "high";
    /**
     * *(string)*指定期望的相机帧数据尺寸
     *
     * 默认为 "medium"
     */
    frameSize: "small" | "medium" | "large";
    /**
     * *(string)*指定期望的拍照图片分辨率，不支持动态修改
     *
     * 默认为 "medium"
     */
    photoResolution: "low" | "medium" | "high" | "original";
    /**
     * 摄像头在非正常终止时触发，如退出后台等情况
     */
    onStop?: (event: UniCameraStopEvent) => void;
    /**
     * 用户不允许使用摄像头时触发
     */
    onError?: (event: UniCameraErrorEvent) => void;
    /**
     * *(eventhandle)*相机初始化完成时触发，e.detail = {maxZoom}
     */
    onInitdone?: (event: UniCameraInitDoneEvent) => void;
    /**
     * *(eventhandle)*在扫码识别成功时触发，仅在 mode="scanCode" 时生效
     */
    onScancode?: (event: UniCameraScanCodeEvent) => void;
  }>;

type _Camera = DefineComponent<_CameraProps>;

/** 相机组件实例 */
type _CameraInstance = InstanceType<_Camera>;

export type {
  _Camera as Camera,
  _CameraInstance as CameraInstance,
  _CameraProps as CameraProps,
};

declare global {
  namespace UniHelper {
    /** 相机组件属性 */
    export type CameraProps = _CameraProps;
    /**
     * 相机组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/camera.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Camera = _Camera;
    /** 相机组件实例 */
    export type CameraInstance = _CameraInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 相机组件
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/camera.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    camera: _Camera;
  }
}
