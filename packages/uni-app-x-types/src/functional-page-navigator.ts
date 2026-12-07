import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/functional-page-navigator.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _FunctionalPageNavigatorProps = CommonProps;

type _FunctionalPageNavigator = DefineComponent<_FunctionalPageNavigatorProps>;

/** FunctionalPageNavigator 实例 */
type _FunctionalPageNavigatorInstance = InstanceType<_FunctionalPageNavigator>;

export type {
  _FunctionalPageNavigator as FunctionalPageNavigator,
  _FunctionalPageNavigatorInstance as FunctionalPageNavigatorInstance,
  _FunctionalPageNavigatorProps as FunctionalPageNavigatorProps,
};

declare global {
  namespace UniHelper {
    /** FunctionalPageNavigator 属性 */
    export type FunctionalPageNavigatorProps = _FunctionalPageNavigatorProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/functional-page-navigator.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type FunctionalPageNavigator = _FunctionalPageNavigator;
    /** FunctionalPageNavigator 实例 */
    export type FunctionalPageNavigatorInstance =
      _FunctionalPageNavigatorInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/functional-page-navigator.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "functional-page-navigator": _FunctionalPageNavigator;
  }
}
