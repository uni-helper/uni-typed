import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";
import type {
  UniVideoControlsToggleEvent,
  UniVideoErrorEvent,
  UniVideoFullScreenChangeEvent,
  UniVideoFullScreenClickEvent,
  UniVideoLoadedMetadataEvent,
  UniVideoProgressEvent,
  UniVideoRecycleEvent,
  UniVideoReuseEvent,
  UniVideoTimeUpdateEvent,
} from "./events";

/**
 * 视频
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/video.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _VideoProps = CommonProps &
  Partial<{
    /**
     * 是否循环播放
     *
     * 默认为 false
     */
    loop: boolean;
    /**
     * 视频资源地址
     */
    src: string;
    /**
     * 指定视频初始播放位置
     *
     * 默认为 0
     */
    initialTime: number;
    /**
     * 指定视频长度
     */
    duration: number;
    /**
     * 是否显示默认播放控件（播放/暂停按钮、播放进度、时间）
     *
     * 默认为 true
     */
    controls: boolean;
    /**
     * 弹幕列表
     *
     * 默认为 \[\]
     */
    danmuList: any[];
    /**
     * 是否显示弹幕按钮，只在初始化时有效，不能动态变更
     *
     * 默认为 false
     */
    danmuBtn: boolean;
    /**
     * 是否展示弹幕，只在初始化时有效，不能动态变更
     *
     * 默认为 false
     */
    enableDanmu: boolean;
    /**
     * 是否自动播放
     *
     * 默认为 false
     */
    autoplay: boolean;
    /**
     * 是否静音播放
     *
     * 默认为 false
     */
    muted: boolean;
    /**
     * 在非全屏模式下，是否开启亮度与音量调节手势
     *
     * 默认为 false
     */
    pageGesture: boolean;
    /**
     * 设置全屏时视频的方向，不指定则根据宽高比自动判断。有效值为 0（正常竖向）, 90（屏幕逆时针90度）, -90（屏幕顺时针90度）
     *
     * 默认为 90
     */
    direction: "0" | "90" | "-90";
    /**
     * 是否显示进度条
     *
     * 默认为 true
     */
    showProgress: boolean;
    /**
     * 是否显示全屏按钮
     *
     * 默认为 true
     */
    showFullscreenBtn: boolean;
    /**
     * 是否显示视频底部控制栏的播放按钮
     *
     * 默认为 true
     */
    showPlayBtn: boolean;
    /**
     * 是否显示视频中间的播放按钮
     *
     * 默认为 true
     */
    showCenterPlayBtn: boolean;
    /**
     * 是否显示loading控件
     *
     * 默认为 true
     */
    showLoading: boolean;
    /**
     * 是否开启播放手势，即双击切换播放、暂停
     *
     * 默认为 true
     */
    enableProgressGesture: boolean;
    /**
     * 当视频大小与 video 容器大小不一致时，视频的表现形式。
     *
     * 默认为 "contain"
     */
    objectFit: "contain" | "fill" | "cover";
    /**
     * 视频封面的图片网络资源地址，如果 controls 属性值为 false 则设置 poster 无效
     */
    poster: string;
    /**
     * 是否显示静音按钮
     *
     * 默认为 false
     */
    showMuteBtn: boolean;
    /**
     * 视频的标题，全屏时在顶部展示
     */
    title: string;
    /**
     * 播放按钮的位置
     */
    playBtnPosition: "bottom" | "center";
    /**
     * 是否开启播放手势，即双击切换播放、暂停
     *
     * 默认为 false
     */
    enablePlayGesture: boolean;
    /**
     * 当跳转到其它页面时，是否自动暂停本页面的视频
     */
    autoPauseIfNavigate: boolean;
    /**
     * 当跳转到其它小程序宿主原生页面时，是否自动暂停本页面的视频
     */
    autoPauseIfOpenNative: boolean;
    /**
     * 在非全屏模式下，是否开启亮度与音量调节手势（同 page-gesture）
     *
     * 默认为 false
     */
    vslideGesture: boolean;
    /**
     * 在全屏模式下，是否开启亮度与音量调节手势
     *
     * 默认为 true
     */
    vslideGestureInFullscreen: boolean;
    /**
     * 视频前贴广告单元ID
     */
    adUnitId: string;
    /**
     * 用于给搜索等场景作为视频封面展示，建议使用无播放 icon 的视频封面图，只支持网络地址
     */
    posterForCrawler: string;
    /**
     * 解码器选择
     *
     * 默认为 "hardware"
     */
    codec: string;
    /**
     * 是否对 http、https 视频源开启本地缓存
     *
     * 默认为 false
     */
    httpCache: boolean;
    /**
     * 播放策略
     *
     * 默认为 0
     */
    playStrategy: number;
    /**
     * 是否为直播源
     */
    isLive: boolean;
    /**
     * *(boolean)*是否展示底部进度条
     */
    showBottomProgress: boolean;
    /**
     * *(boolean)*显示投屏按钮。安卓在同层渲染下生效，支持 DLNA 协议；iOS 支持 AirPlay 和 DLNA 协议。可以通过VideoContext的相关方法进行操作。
     */
    showCastingButton: boolean;
    /**
     * *(string/Array)*设置小窗模式： push, pop，空字符串或通过数组形式设置多种模式（如： \["push", "pop"]）
     */
    pictureInPictureMode: any;
    /**
     * *(boolean)*是否在小窗模式下显示播放进度
     */
    pictureInPictureShowProgress: boolean;
    /**
     * *(string)*小窗模式下小窗的初始显示位置，格式为 (alignment, y)，其中 alignment 表示小窗吸附屏幕左侧还是右侧，可选值为 left、right，y 代表小窗最顶部所在的屏幕高度百分比
     */
    pictureInPictureInitPosition: string;
    /**
     * *(boolean)*是否开启手机横屏时自动全屏，当系统设置开启自动旋转时生效
     */
    enableAutoRotation: boolean;
    /**
     * *(boolean)*是否显示锁屏按钮，仅在全屏时显示，锁屏后控制栏的操作
     */
    showScreenLockButton: boolean;
    /**
     * *(boolean)*是否显示截屏按钮，仅在全屏时显示
     */
    showSnapshotButton: boolean;
    /**
     * *(boolean)*是否展示后台音频播放按钮
     */
    showBackgroundPlaybackButton: boolean;
    /**
     * *(string)*进入后台音频播放后的通知栏图标（Android 独有）
     */
    backgroundPoster: string;
    /**
     * *(string)*格式固定为 https://servicewechat.com/{appid}/{version}/page-frame.html，其中 {appid} 为小程序的 appid，{version} 为小程序的版本号，版本号为 0 表示为开发版、体验版以及审核版本，版本号为 devtools 表示为开发者工具，其余为正式版本；
     */
    referrerPolicy: "origin" | "no-referrer";
    /**
     * *(boolean)*是否为 DRM 视频源
     */
    isDrm: boolean;
    /**
     * *(string)*DRM 设备身份认证 url，仅 is-drm 为 true 时生效 (Android)
     */
    provisionUrl: string;
    /**
     * *(string)*DRM 设备身份认证 url，仅 is-drm 为 true 时生效 (iOS)
     */
    certificateUrl: string;
    /**
     * *(string)*DRM 获取加密信息 url，仅 is-drm 为 true 时生效
     */
    licenseUrl: string;
    /**
     * *(number)*指定码率上界，单位为比特每秒
     */
    preferredPeakBitRate: number;
    /**
     * 自定义 header
     */
    header: Record<string, any>;
    /**
     * 视频元数据加载完成时触发
     */
    onLoadedmetadata?: (event: UniVideoLoadedMetadataEvent) => void;
    /**
     * 当开始/继续播放时触发
     */
    onPlay?: (event: UniEvent) => void;
    /**
     * 当暂停播放时触发
     */
    onPause?: (event: UniEvent) => void;
    /**
     * 当播放到视频末尾时触发
     */
    onEnded?: (event: UniEvent) => void;
    /**
     * 播放进度变化时触发，event.detail = { currentTime, duration }。触发频率 250ms 一次
     */
    onTimeupdate?: (event: UniVideoTimeUpdateEvent) => void;
    /**
     * 当视频进入和退出全屏时触发，event.detail = { fullScreen, direction }，direction取为 vertical 或 horizontal
     */
    onFullscreenchange?: (event: UniVideoFullScreenChangeEvent) => void;
    /**
     * 视频出现缓冲时触发
     */
    onWaiting?: (event: UniEvent) => void;
    /**
     * 播放出错时触发
     */
    onError?: (event: UniVideoErrorEvent) => void;
    /**
     * 加载进度变化时触发，只支持一段加载。event.detail = { buffered }，百分比
     */
    onProgress?: (event: UniVideoProgressEvent) => void;
    /**
     * 视频全屏播放时点击屏幕触发。event.detail = { screenX, screenY, screenWidth, screenHeight }
     */
    onFullscreenclick?: (event: UniVideoFullScreenClickEvent) => void;
    /**
     * 切换 controls 显示隐藏时触发。event.detail = { show }
     */
    onControlstoggle?: (event: UniVideoControlsToggleEvent) => void;
    /**
     * 组件回收时的生命周期钩子
     */
    onRecycle?: (event: UniVideoRecycleEvent) => void;
    /**
     * 组件复用时的生命周期钩子
     */
    onReuse?: (event: UniVideoReuseEvent) => void;
    /**
     * *(eventhandler)*播放器进入小窗
     */
    onEnterpictureinpicture?: (event: UniEvent) => void;
    /**
     * *(eventhandler)*播放器退出小窗
     */
    onLeavepictureinpicture?: (event: UniEvent) => void;
    /**
     * *(eventhandler)*seek 完成时触发
     */
    onSeekcomplete?: (event: UniEvent) => void;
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

type _Video = DefineComponent<_VideoProps>;

/** 视频实例 */
type _VideoInstance = InstanceType<_Video>;

export type {
  _Video as Video,
  _VideoInstance as VideoInstance,
  _VideoProps as VideoProps,
};

declare global {
  namespace UniHelper {
    /** 视频属性 */
    export type VideoProps = _VideoProps;
    /**
     * 视频
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/video.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Video = _Video;
    /** 视频实例 */
    export type VideoInstance = _VideoInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 视频
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/video.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    video: _Video;
  }
}

// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * 视频
       *
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/video.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      video: _VideoProps;
    }
  }
}

// 3.4 <= Vue
declare module "vue" {
  interface IntrinsicElementAttributes {
    /**
     * 视频
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/video.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    /* @ts-expect-error Override. */
    video: _VideoProps;
  }
}
