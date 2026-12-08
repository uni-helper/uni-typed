import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * 可移动的视图容器，在页面中可以拖拽滑动
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/movable-view.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _MovableViewProps = CommonProps &
  Partial<{
    /**
     * movable-view的移动方向，属性值有all、vertical、horizontal、none。
     *
     * 默认为 "none"。
     */
    direction: "all" | "vertical" | "horizontal" | "none";
    /**
     * 开启后，用手指或鼠标在区域内快速拖动并立即松开，视图会沿松手时的方向继续滑动。松手速度越快、摩擦系数（friction）越小，滑得越远，直到停下或碰到边界。
     *
     * 默认为 false。
     */
    inertia: boolean;
    /**
     * 开启后，可以把视图拖过边界，松手后回到可移动范围。保持动画（animation）开启，调节阻尼系数（damping）可以对比回弹速度。
     *
     * 默认为 false。
     */
    outOfBounds: boolean;
    /**
     * 定义 x 轴方向的偏移，如果 x 的值不在可移动范围内，会自动移动到可移动范围。改变 x 的值会触发动画。
     *
     * 默认为 0。
     */
    x: string | number;
    /**
     * 定义 y 轴方向的偏移，如果 y 的值不在可移动范围内，会自动移动到可移动范围。改变 y 的值会触发动画。
     *
     * 默认为 0。
     */
    y: string | number;
    /**
     * 阻尼系数。开启允许越界（out-of-bounds）和动画（animation），把视图拖过边界再松手，对比阻尼为 5 和 60 时的回弹速度。值越大，回弹越快，也会加快 x 或 y 属性变化引起的动画。
     *
     * 默认为 20。
     */
    damping: number;
    /**
     * 摩擦系数，仅在开启惯性（inertia）时影响松手后的滑行。分别设为 1 和 10，从同一位置沿同一方向快速短拖后松手，给视图留出滑行空间。松手速度相近时，值越大，滑行越短、停止越快。非正数按默认值 2 处理。
     *
     * 默认为 2。
     */
    friction: number;
    /**
     * 是否禁用。
     *
     * 默认为 false。
     */
    disabled: boolean;
    /**
     * 是否支持双指缩放，默认缩放手势生效区域是在 movable-view 内。
     *
     * 默认为 false。
     */
    scale: boolean;
    /**
     * 定义缩放倍数最小值，默认为 0.1。
     *
     * 默认为 0.1。
     */
    scaleMin: number;
    /**
     * 定义缩放倍数最大值，默认为 10。
     *
     * 默认为 10。
     */
    scaleMax: number;
    /**
     * 定义缩放倍数，取值范围为 0.1 - 10。
     *
     * 默认为 1。
     */
    scaleValue: number;
    /**
     * 是否使用动画，默认为 true。
     *
     * 默认为 true。
     */
    animation: boolean;
  }>;

type _MovableView = DefineComponent<_MovableViewProps>;

/** 可移动的视图容器，在页面中可以拖拽滑动实例 */
type _MovableViewInstance = InstanceType<_MovableView>;

export type {
  _MovableView as MovableView,
  _MovableViewInstance as MovableViewInstance,
  _MovableViewProps as MovableViewProps,
};

declare global {
  namespace UniHelper {
    /** 可移动的视图容器，在页面中可以拖拽滑动属性 */
    export type MovableViewProps = _MovableViewProps;
    /**
     * 可移动的视图容器，在页面中可以拖拽滑动
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/movable-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type MovableView = _MovableView;
    /** 可移动的视图容器，在页面中可以拖拽滑动实例 */
    export type MovableViewInstance = _MovableViewInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 可移动的视图容器，在页面中可以拖拽滑动
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/movable-view.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "movable-view": _MovableView;
  }
}
