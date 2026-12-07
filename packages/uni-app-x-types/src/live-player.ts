import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";
import type {
  UniLivePlayerErrorEvent,
  UniLivePlayerFullscreenchangeEvent,
  UniLivePlayerStatechangeEvent,
} from "./events";

/**
 * 实时音视频播放
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/live-player.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _LivePlayerProps = CommonProps &
  Partial<{
    /**
     * 音视频地址。微信小程序支持 flv, rtmp 格式，app平台支持 rtmp, hls 协议
     */
    src: string;
    /**
     * live（直播），RTC（实时通话）
     */
    mode: "RTC" | "live";
    /**
     * 自动播放
     *
     * 默认为 false
     */
    autoplay: boolean;
    /**
     * 是否静音
     *
     * 默认为 false
     */
    muted: boolean;
    /**
     * 画面方向，可选值有 vertical，horizontal
     *
     * 默认为 "vertical"
     */
    orientation: "vertical" | "horizontal";
    /**
     * 填充模式，可选值有 contain，fillCrop
     *
     * 默认为 "contain"
     */
    objectFit: "contain" | "fillCrop";
    /**
     * 进入后台时是否静音
     *
     * 默认为 false
     */
    backgroundMute: boolean;
    /**
     * 最小缓冲区，单位s
     */
    minCache: string;
    /**
     * 最大缓冲区，单位s
     */
    maxCache: string;
    /**
     * *(string)*声音输出方式
     */
    soundMode: "speaker" | "ear";
    /**
     * *(boolean)*当跳转到本小程序的其他页面时，是否自动暂停本页面的实时音视频播放
     */
    autoPauseIfNavigate: boolean;
    /**
     * *(boolean)*当跳转到其它微信原生页面时，是否自动暂停本页面的实时音视频播放
     */
    autoPauseIfOpenNative: boolean;
    /**
     * *(string/Array)*设置小窗模式： push, pop，空字符串或通过数组形式设置多种模式（如： \["push", "pop"]）
     */
    pictureInPictureMode: any;
    /**
     * *(string)*小窗模式下小窗的初始显示位置，格式为 (alignment, y)，其中 alignment 表示小窗吸附屏幕左侧还是右侧，可选值为 left、right，y 代表小窗最顶部所在的屏幕高度百分比
     */
    pictureInPictureInitPosition: string;
    /**
     * *(boolean)*是否开启手机横屏时自动全屏，当系统设置开启自动旋转时生效
     */
    enableAutoRotation: boolean;
    /**
     * *(string)*格式固定为 https://servicewechat.com/{appid}/{version}/page-frame.html，其中 {appid} 为小程序的 appid，{version} 为小程序的版本号，版本号为 0 表示为开发版、体验版以及审核版本，版本号为 devtools 表示为开发者工具，其余为正式版本；
     */
    referrerPolicy: "origin" | "no-referrer";
    /**
     * *(boolean)*是否支持投屏。开启后，可以通过 LivePlayerContext) 上相关方法进行操作。
     */
    enableCasting: boolean;
    /**
     *
     * 默认为 0
     */
    duration: number;
    /**
     *
     * 默认为 0
     */
    initialTime: number;
    /**
     *
     * 默认为 false
     */
    loop: boolean;
    /**
     *
     * 默认为 "auto"
     */
    codec: string;
    /**
     *
     * 默认为 true
     */
    showPlayBtn: boolean;
    /**
     *
     * 默认为 true
     */
    showMuteBtn: boolean;
    /**
     *
     * 默认为 true
     */
    showFullscreenBtn: boolean;
    /**
     *
     * 默认为 false
     */
    showProgress: boolean;
    /**
     *
     * 默认为 true
     */
    enableProgressGesture: boolean;
    /**
     *
     * 默认为 ""
     */
    poster: string;
    /**
     *
     * 默认为 true
     */
    controls: boolean;
    /**
     *
     * 默认为 true
     */
    showCenterPlayBtn: boolean;
    /**
     *
     * 默认为 true
     */
    showLoading: boolean;
    /**
     * 播放状态变化事件，event.detail = {code}
     */
    onStatechange?: (event: UniLivePlayerStatechangeEvent) => void;
    /**
     * 全屏变化事件，event.detail = {direction, fullScreen}
     */
    onFullscreenchange?: (event: UniLivePlayerFullscreenchangeEvent) => void;
    /**
     * 错误事件，event.detail = {errCode, errMsg}
     */
    onError?: (event: UniLivePlayerErrorEvent) => void;
    /**
     * 网络状态通知，detail = {info}
     */
    onNetstatus?: (event: UniEvent) => void;
    /**
     * *(eventhandler)*播放音量大小通知，detail = {}
     */
    onAudiovolumenotify?: (event: UniEvent) => void;
    /**
     * *(eventhandler)*播放器进入小窗
     */
    onEnterpictureinpicture?: (event: UniEvent) => void;
    /**
     * *(eventhandler)*播放器退出小窗
     */
    onLeavepictureinpicture?: (event: UniEvent) => void;
    /**
     * *(eventhandler)*用户选择投屏设备时触发 detail = { state: "success"/"fail" }
     */
    onCastinguserselect?: (event: UniEvent) => void;
    /**
     * *(eventhandler)*投屏成功/失败时触发 detail = { type, state: "success"/"fail" }
     */
    onCastingstatechange?: (event: UniEvent) => void;
    /**
     * *(eventhandler)*投屏被中断时触发
     */
    onCastinginterrupt?: (event: UniEvent) => void;
  }>;

type _LivePlayer = DefineComponent<_LivePlayerProps>;

/** 实时音视频播放实例 */
type _LivePlayerInstance = InstanceType<_LivePlayer>;

export type {
  _LivePlayer as LivePlayer,
  _LivePlayerInstance as LivePlayerInstance,
  _LivePlayerProps as LivePlayerProps,
};

declare global {
  namespace UniHelper {
    /** 实时音视频播放属性 */
    export type LivePlayerProps = _LivePlayerProps;
    /**
     * 实时音视频播放
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/live-player.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type LivePlayer = _LivePlayer;
    /** 实时音视频播放实例 */
    export type LivePlayerInstance = _LivePlayerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 实时音视频播放
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/live-player.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "live-player": _LivePlayer;
  }
}
