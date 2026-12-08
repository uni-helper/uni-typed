import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 页面导航条配置节点
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/navigation-bar.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _NavigationBarProps = CommonProps &
  Partial<{
    /**
     * 导航条标题。
     */
    title: string;
    /**
     * 标题icon。
     */
    titleIcon: string;
    /**
     * 标题icon圆角。
     */
    titleIconRadius: string;
    /**
     * 副标题文字内容，显示在主标题下方。
     */
    subtitleText: string;
    /**
     * 副标题文字字体大小，如 14px。
     */
    subtitleSize: string;
    /**
     * 副标题文字颜色，支持 #RRGGBB 或 rgba 格式。
     */
    subtitleColor: string;
    /**
     * 副标题超出显示区域时的处理方式，支持 clip 和 ellipsis。
     */
    subtitleOverflow: string;
    /**
     * 标题对齐方式，支持 center、left 和 auto。
     */
    titleAlign: string;
    /**
     * 导航条背景图片路径或线性渐变。
     */
    backgroundImage: string;
    /**
     * 背景图片重复方式，支持 repeat、repeat-x、repeat-y 和 no-repeat。
     */
    backgroundRepeat: string;
    /**
     * 标题栏背景高斯模糊效果，支持 dark、extralight、light 和 none。
     */
    blurEffect: string;
    /**
     * 是否在导航条显示 loading 加载提示。
     */
    loading: string;
    /**
     * 导航条前景颜色值，包括按钮、标题、状态栏的颜色，仅支持 #ffffff 和 #000000。
     */
    frontColor: string;
    /**
     * 导航条背景颜色值，有效值为十六进制颜色。
     */
    backgroundColor: string;
    /**
     * 改变导航栏颜色时的动画时长，默认为 0 （即没有动画效果）。
     */
    colorAnimationDuration: number;
    /**
     * 改变导航栏颜色时的动画方式，支持 linear 、 easeIn 、 easeOut 和 easeInOut。
     */
    colorAnimationTimingFunc: string;
  }>;

type _NavigationBar = DefineComponent<_NavigationBarProps>;

/** 页面导航条配置节点实例 */
type _NavigationBarInstance = InstanceType<_NavigationBar>;

export type {
  _NavigationBar as NavigationBar,
  _NavigationBarInstance as NavigationBarInstance,
  _NavigationBarProps as NavigationBarProps,
};

declare global {
  namespace UniHelper {
    /** 页面导航条配置节点属性 */
    export type NavigationBarProps = _NavigationBarProps;
    /**
     * 页面导航条配置节点
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/navigation-bar.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type NavigationBar = _NavigationBar;
    /** 页面导航条配置节点实例 */
    export type NavigationBarInstance = _NavigationBarInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 页面导航条配置节点
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/navigation-bar.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "navigation-bar": _NavigationBar;
  }
}
