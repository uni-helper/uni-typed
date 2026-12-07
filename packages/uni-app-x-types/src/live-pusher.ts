import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";
import type {
  UniLivePusherErrorEvent,
  UniLivePusherNetstatusEvent,
  UniLivePusherStatechangeEvent,
} from "./events";

/**
 * 实时音视频录制
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/live-pusher.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _LivePusherProps = CommonProps &
  Partial<{
    /**
     * 推流地址，支持 rtmp 协议
     */
    url: string;
    /**
     * SD（标清）, HD（高清）, FHD（超清）, RTC（实时通话）
     *
     * 默认为 "SD"
     */
    mode: "RTC" | "SD" | "HD" | "FHD" | "QVGA" | "HVGA";
    /**
     * 自动推流
     */
    autopush: boolean;
    /**
     * 是否静音
     *
     * 默认为 false
     */
    muted: boolean;
    /**
     * 开启摄像头
     *
     * 默认为 true
     */
    enableCamera: boolean;
    /**
     * 自动获取焦点
     *
     * 默认为 true
     */
    autoFocus: boolean;
    /**
     * 画面方向，可选值有 vertical，horizontal
     *
     * 默认为 "vertical"
     */
    orientation: "vertical" | "horizontal";
    /**
     * 美颜，取值范围 0-9（iOS取值范围为1） ，0 表示关闭
     *
     * 默认为 0
     */
    beauty: number;
    /**
     * 视频宽高比例
     *
     * 默认为 "3:4"
     */
    aspect: string;
    /**
     * 最小码率
     *
     * 默认为 200
     */
    minBitrate: number;
    /**
     * 最大码率
     *
     * 默认为 1000
     */
    maxBitrate: number;
    /**
     * 进入后台时推流的等待画面
     */
    waitingImage: string;
    /**
     * 等待画面资源的MD5值
     */
    waitingImageMd5: string;
    /**
     * 进入后台时是否静音
     *
     * 默认为 false
     */
    backgroundMute: boolean;
    /**
     * *(boolean)*自定义渲染，允许开发者自行处理所采集的视频帧，详见LivePusherContext)
     */
    enableVideoCustomRender: boolean;
    /**
     * *(number)*美白，取值范围 0-9（iOS取值范围为1） ，0 表示关闭
     *
     * 默认为 0
     */
    whiteness: number;
    /**
     * *(string)*高音质(48KHz)或低音质(16KHz)，值为high, low
     *
     * 默认为 "high"
     */
    audioQuality: string;
    /**
     * *(string)*等待画面资源的MD5值
     */
    waitingImageHash: string;
    /**
     * *(boolean)*调整焦距
     */
    zoom: number;
    /**
     * *(string)*前置或后置，值为front, back
     *
     * 默认为 "front"
     */
    devicePosition: string;
    /**
     * *(boolean)*设置推流画面是否镜像，产生的效果在 live-player 反应到
     */
    mirror: boolean;
    /**
     * *(boolean)*同 mirror 属性，后续 mirror 将废弃
     *
     * 默认为 false
     */
    remoteMirror: boolean;
    /**
     * *(string)*控制本地预览画面是否镜像
     *
     * 默认为 "auto"
     */
    localMirror: "auto" | "enable" | "disable";
    /**
     * *(number)*音频混响类型
     */
    audioReverbType: "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7";
    /**
     * *(boolean)*开启或关闭麦克风
     *
     * 默认为 true
     */
    enableMic: boolean;
    /**
     * *(boolean)*是否开启音频自动增益
     */
    enableAgc: boolean;
    /**
     * *(boolean)*是否开启音频噪声抑制
     */
    enableAns: boolean;
    /**
     * *(string)*音量类型
     */
    audioVolumeType: "auto" | "media" | "voicecall";
    /**
     * *(number)*上推的视频流的分辨率宽度
     */
    videoWidth: number;
    /**
     * *(number)*上推的视频流的分辨率高度
     */
    videoHeight: number;
    /**
     * *(string)*设置美颜类型
     */
    beautyStyle: "smooth" | "nature";
    /**
     * *(string)*设置色彩滤镜
     */
    filter:
      | "standard"
      | "pink"
      | "nostalgia"
      | "blues"
      | "romantic"
      | "cool"
      | "fresher"
      | "solor"
      | "aestheticism"
      | "whitening"
      | "cerisered";
    /**
     * *(string/Array)*设置小窗模式： push, pop，空字符串或通过数组形式设置多种模式（如： \["push", "pop"]）
     */
    pictureInPictureMode: any;
    /**
     * *(number)*0：关闭变声；1：熊孩子；2：萝莉；3：大叔；4：重金属；6：外国人；7：困兽；8：死肥仔；9：强电流；10：重机械；11：空灵
     */
    voiceChangerType: number;
    /**
     * *(boolean)*是否启动自定义特效，设定后不能更改
     */
    customEffect: boolean;
    /**
     * *(number)*自定义特效美白效果，取值 0~1。需要开启 custom-effect
     */
    skinWhiteness: number;
    /**
     * *(number)*自定义特效磨皮效果，取值 0~1。需要开启 custom-effect
     */
    skinSmoothness: number;
    /**
     * *(number)*自定义特效瘦脸效果，取值 0~1。需要开启 custom-effect
     */
    faceThinness: number;
    /**
     * *(number)*自定义特效大眼效果，取值 0~1。需要开启 custom-effect
     */
    eyeBigness: number;
    /**
     * *(number)*帧率，有效值为 1~30
     */
    fps: number;
    /**
     * 播放状态变化事件，event.detail = {code, message}
     */
    onStatechange?: (event: UniLivePusherStatechangeEvent) => void;
    /**
     * 错误事件，event.detail = {errCode, errMsg}
     */
    onError?: (event: UniLivePusherErrorEvent) => void;
    /**
     * 网络状态通知，event.detail = {videoBitrate, audioBitrate, videoFPS, videoGOP, netSpeed, videoWidth, videoHeight}
     */
    onNetstatus?: (event: UniLivePusherNetstatusEvent) => void;
    /**
     * *(eventhandle)*背景音开始播放时触发
     */
    onBgmstart?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*背景音进度变化时触发，detail = {progress, duration}
     */
    onBgmprogress?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*背景音播放完成时触发
     */
    onBgmcomplete?: (event: UniEvent) => void;
    /**
     * *(eventhandle)*返回麦克风采集的音量大小
     */
    onAudiovolumenotify?: (event: UniEvent) => void;
    /**
     * *(eventhandler)*进入小窗
     */
    onEnterpictureinpicture?: (event: UniEvent) => void;
    /**
     * *(eventhandler)*退出小窗
     */
    onLeavepictureinpicture?: (event: UniEvent) => void;
  }>;

type _LivePusher = DefineComponent<_LivePusherProps>;

/** 实时音视频录制实例 */
type _LivePusherInstance = InstanceType<_LivePusher>;

export type {
  _LivePusher as LivePusher,
  _LivePusherInstance as LivePusherInstance,
  _LivePusherProps as LivePusherProps,
};

declare global {
  namespace UniHelper {
    /** 实时音视频录制属性 */
    export type LivePusherProps = _LivePusherProps;
    /**
     * 实时音视频录制
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/live-pusher.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type LivePusher = _LivePusher;
    /** 实时音视频录制实例 */
    export type LivePusherInstance = _LivePusherInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 实时音视频录制
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/live-pusher.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "live-pusher": _LivePusher;
  }
}
