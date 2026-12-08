import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/root-portal.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _RootPortalProps = CommonProps &
  Partial<{
    /**
     * 是否从页面中脱离出来。
     */
    enable: boolean;
  }>;

type _RootPortal = DefineComponent<_RootPortalProps>;

/** RootPortal 实例 */
type _RootPortalInstance = InstanceType<_RootPortal>;

export type {
  _RootPortal as RootPortal,
  _RootPortalInstance as RootPortalInstance,
  _RootPortalProps as RootPortalProps,
};

declare global {
  namespace UniHelper {
    /** RootPortal 属性 */
    export type RootPortalProps = _RootPortalProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/root-portal.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type RootPortal = _RootPortal;
    /** RootPortal 实例 */
    export type RootPortalInstance = _RootPortalInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/root-portal.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "root-portal": _RootPortal;
  }
}
