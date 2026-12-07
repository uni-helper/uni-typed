import type { DefineComponent } from "vue";
import type { CommonProps, UniEvent } from "./common";

/**
 * 页面链接
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/navigator.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _NavigatorProps = CommonProps &
  Partial<{
    /**
     * 在哪个目标上发生跳转，默认当前应用
     */
    target: "self" | "miniProgram";
    /**
     * 当前应用内的跳转链接
     */
    url: string;
    /**
     * 跳转方式
     *
     * 默认为 "navigate"
     */
    openType:
      | "navigate"
      | "redirect"
      | "switchTab"
      | "reLaunch"
      | "navigateBack"
      | "exit";
    /**
     * 当 open-type 为 navigateBack 时有效，表示回退的层数
     *
     * 默认为 1
     */
    delta: number;
    /**
     * 当target="miniProgram"时有效，要打开的小程序 appId
     */
    appId: string;
    /**
     * 当target="miniProgram"时有效，打开的页面路径，如果为空则打开首页
     */
    path: string;
    /**
     * 当target="miniProgram"时有效，需要传递给目标应用的数据，目标应用可在 App.onLaunch()，App.onShow() 中获取到这份数据
     */
    extraData: Record<string, any>;
    /**
     * 当target="miniProgram"时有效，要打开的小程序版本，有效值 develop（开发版），trial（体验版），release（正式版），仅在当前小程序为开发版或体验版时此参数有效；如果当前小程序是体验版或正式版，则打开的小程序必定是正式版
     */
    version: "develop" | "trial" | "release";
    /**
     * 当 open-type="navigateTo" 或 open-type="navigateBack" 时有效，窗口的显示/关闭的动画类型。
     *
     * 默认为 "pop-in/out"
     */
    animationType:
      | "auto"
      | "none"
      | "slide-in-right"
      | "slide-in-left"
      | "slide-in-top"
      | "slide-in-bottom"
      | "fade-in"
      | "zoom-out"
      | "zoom-fade-out"
      | "pop-in"
      | "slide-out-right"
      | "slide-out-left"
      | "slide-out-top"
      | "slide-out-bottom"
      | "fade-out"
      | "zoom-in"
      | "zoom-fade-in"
      | "pop-out";
    /**
     * 当 open-type="navigateTo" 或 open-type="navigateBack" 时有效，窗口的显示/关闭动画的持续时间。
     *
     * 默认为 300
     */
    animationDuration: number;
    /**
     * 指定按下去的样式类。当 hover-class="none" 时，没有点击态效果
     */
    hoverClass: string;
    /**
     * 指定是否阻止本节点的祖先节点出现点击态
     */
    hoverStopPropagation: boolean;
    /**
     * 按住后多久出现点击态，单位毫秒
     */
    hoverStartTime: number;
    /**
     * 手指松开后点击态保留时间，单位毫秒
     */
    hoverStayTime: number;
    /**
     * 是否给 navigator 组件加一层 a 标签控制 ssr 渲染
     *
     * 默认为 true
     */
    renderLink: boolean;
    /**
     * *(string)*当target="miniProgram"时有效，当传递该参数后，可以不传 app-id 和 path。链接可以通过【小程序菜单】->【复制链接】获取。
     */
    shortLink: string;
    /**
     * *(string)*当target="miniProgram"且open-type="navigate/navigateBack"时有效，跳转小程序成功
     */
    onSuccess?: (event: UniEvent) => void;
    /**
     * *(string)*当target="miniProgram"且open-type="navigate/navigateBack"时有效，跳转小程序失败
     */
    onFail?: (event: UniEvent) => void;
    /**
     * *(string)*当target="miniProgram"且open-type="navigate/navigateBack"时有效，跳转小程序完成
     */
    onComplete?: (event: UniEvent) => void;
  }>;

type _Navigator = DefineComponent<_NavigatorProps>;

/** 页面链接实例 */
type _NavigatorInstance = InstanceType<_Navigator>;

export type {
  _Navigator as Navigator,
  _NavigatorInstance as NavigatorInstance,
  _NavigatorProps as NavigatorProps,
};

declare global {
  namespace UniHelper {
    /** 页面链接属性 */
    export type NavigatorProps = _NavigatorProps;
    /**
     * 页面链接
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/navigator.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Navigator = _Navigator;
    /** 页面链接实例 */
    export type NavigatorInstance = _NavigatorInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 页面链接
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/navigator.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    navigator: _Navigator;
  }
}
