import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 自定义tabBar
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/custom-tab-bar.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _CustomTabBarProps = CommonProps &
  Partial<{
    /**
     * 选项的排列方向。
     *
     * horizontal 选项的排列方向水平。
     *
     * vertical 选项的排列方向垂直。
     */
    direction: "horizontal" | "vertical";
    /**
     * 是否显示icon。
     */
    showIcon: boolean;
    /**
     * 选中的tabBar选项索引值。
     */
    selected: number;
  }>;

type _CustomTabBar = DefineComponent<_CustomTabBarProps>;

/** 自定义tabBar实例 */
type _CustomTabBarInstance = InstanceType<_CustomTabBar>;

export type {
  _CustomTabBar as CustomTabBar,
  _CustomTabBarInstance as CustomTabBarInstance,
  _CustomTabBarProps as CustomTabBarProps,
};

declare global {
  namespace UniHelper {
    /** 自定义tabBar属性 */
    export type CustomTabBarProps = _CustomTabBarProps;
    /**
     * 自定义tabBar
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/custom-tab-bar.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type CustomTabBar = _CustomTabBar;
    /** 自定义tabBar实例 */
    export type CustomTabBarInstance = _CustomTabBarInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 自定义tabBar
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/custom-tab-bar.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "custom-tab-bar": _CustomTabBar;
  }
}
