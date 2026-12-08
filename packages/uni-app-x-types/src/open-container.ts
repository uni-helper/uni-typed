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
type _OpenContainerProps = CommonProps &
  Partial<{
    /**
     * 初始容器背景色。
     */
    closedColor: string;
    /**
     * 初始容器影深大小。
     */
    closedElevation: number;
    /**
     * 初始容器圆角大小。
     */
    closedBorderRadius: number;
    /**
     * fadeThrough 模式下的过渡背景色。
     */
    middleColor: string;
    /**
     * 打开状态下容器背景色。
     */
    openColor: string;
    /**
     * 打开状态下容器影深大小。
     */
    openElevation: number;
    /**
     * 打开状态下容器圆角大小。
     */
    openBorderRadius: number;
    /**
     * 动画时长。
     */
    transitionDuration: number;
    /**
     * 动画类型。
     *
     * fade 将传入元素淡入传出元素之上。
     *
     * fadeThrough 首先淡出传出元素，并在传出元素完全淡出后开始淡入传入元素。
     */
    transitionType: "fade" | "fadeThrough";
  }>;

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
