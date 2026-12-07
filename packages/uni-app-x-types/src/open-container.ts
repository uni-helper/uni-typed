import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/open-container.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _OpenContainerProps = CommonProps;

type _OpenContainer = DefineComponent<_OpenContainerProps>;

/** OpenContainer 实例 */
type _OpenContainerInstance = InstanceType<_OpenContainer>;

export type {
  _OpenContainer as OpenContainer,
  _OpenContainerInstance as OpenContainerInstance,
  _OpenContainerProps as OpenContainerProps,
};

declare global {
  namespace UniHelper {
    /** OpenContainer 属性 */
    export type OpenContainerProps = _OpenContainerProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/open-container.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type OpenContainer = _OpenContainer;
    /** OpenContainer 实例 */
    export type OpenContainerInstance = _OpenContainerInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/open-container.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "open-container": _OpenContainer;
  }
}
