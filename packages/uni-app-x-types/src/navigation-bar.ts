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
type _NavigationBarProps = CommonProps;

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
