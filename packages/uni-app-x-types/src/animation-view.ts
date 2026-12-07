import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";

/**
 * Lottie 动画 > 本 Component 是 uni ext component，需下载插件：animation-view
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/animation-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _AnimationViewProps = CommonProps &
  Partial<{
    /**
     * 动画资源地址，目前只支持绝对路径
     *
     * 默认为 ""
     */
    path: string;
    /**
     * 动画是否循环播放
     *
     * 默认为 false
     */
    loop: boolean;
    /**
     * 动画是否自动播放
     *
     * 默认为 false
     */
    autoplay: boolean;
    /**
     * 动画操作，可取值 play、pause、stop
     *
     * 默认为 "stop"
     */
    action: "play" | "pause" | "stop";
    /**
     * 是否隐藏动画
     *
     * 默认为 false
     */
    hidden: boolean;
    onEnded?: (event: UniEvent) => void;
  }>;

type _AnimationView = DefineComponent<_AnimationViewProps>;

/** Lottie 动画 > 本 Component 是 uni ext component，需下载插件：animation-view实例 */
type _AnimationViewInstance = InstanceType<_AnimationView>;

export type {
  _AnimationView as AnimationView,
  _AnimationViewInstance as AnimationViewInstance,
  _AnimationViewProps as AnimationViewProps,
};

declare global {
  namespace UniHelper {
    /** Lottie 动画 > 本 Component 是 uni ext component，需下载插件：animation-view属性 */
    export type AnimationViewProps = _AnimationViewProps;
    /**
     * Lottie 动画 > 本 Component 是 uni ext component，需下载插件：animation-view
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/animation-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type AnimationView = _AnimationView;
    /** Lottie 动画 > 本 Component 是 uni ext component，需下载插件：animation-view实例 */
    export type AnimationViewInstance = _AnimationViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * Lottie 动画 > 本 Component 是 uni ext component，需下载插件：animation-view
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/animation-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "animation-view": _AnimationView;
  }
}
