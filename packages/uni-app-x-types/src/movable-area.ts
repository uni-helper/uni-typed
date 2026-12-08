import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * movable-view 的可移动区域
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/movable-area.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _MovableAreaProps = CommonProps &
  Partial<{
    /**
     * 当里面的movable-view设置为支持双指缩放时，设置此值可将缩放手势生效区域修改为整个movable-area。
     *
     * 默认为 false。
     */
    scaleArea: boolean;
  }>;

type _MovableArea = DefineComponent<_MovableAreaProps>;

/** movable-view 的可移动区域实例 */
type _MovableAreaInstance = InstanceType<_MovableArea>;

export type {
  _MovableArea as MovableArea,
  _MovableAreaInstance as MovableAreaInstance,
  _MovableAreaProps as MovableAreaProps,
};

declare global {
  namespace UniHelper {
    /** movable-view 的可移动区域属性 */
    export type MovableAreaProps = _MovableAreaProps;
    /**
     * movable-view 的可移动区域
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/movable-area.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type MovableArea = _MovableArea;
    /** movable-view 的可移动区域实例 */
    export type MovableAreaInstance = _MovableAreaInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * movable-view 的可移动区域
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/movable-area.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "movable-area": _MovableArea;
  }
}
