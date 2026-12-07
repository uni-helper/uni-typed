import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";
import type {
  UniSwiperAnimationFinishEvent,
  UniSwiperChangeEvent,
  UniSwiperTransitionEvent,
} from "./events";

/**
 * 滑块视图容器
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/swiper.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _SwiperProps = CommonProps &
  Partial<{
    /**
     * 是否显示面板指示点
     *
     * 默认为 false
     */
    indicatorDots: string | boolean;
    /**
     * 指示点颜色，蒸汽模式推荐使用 indicator-style 定制指示点颜色
     *
     * 默认为 "rgba(0, 0, 0, .3)"
     */
    indicatorColor: string;
    /**
     * 当前选中的指示点颜色，蒸汽模式推荐使用 indicator-active-style 定制指示点颜色
     *
     * 默认为 "#000000"
     */
    indicatorActiveColor: string;
    /**
     * swiper-item 可见时的 class
     */
    activeClass: string;
    /**
     * acceleration 设置为 {{true}} 时且处于滑动过程中，中间若干屏处于可见时的class
     */
    changingClass: boolean;
    /**
     * 当开启时，会根据滑动速度，连续滑动多屏
     */
    acceleration: boolean;
    /**
     * 是否禁用代码变动触发 swiper 切换时使用动画。
     */
    disableProgrammaticAnimation: boolean;
    /**
     * 是否禁止用户 touch 操作
     *
     * 默认为 false
     */
    disableTouch: string | boolean;
    /**
     * 是否监听用户的触摸事件
     */
    touchable: boolean;
    /**
     * 指定 swiper 切换缓动动画类型，有效值：default、linear、easeInCubic、easeOutCubic、easeInOutCubic
     *
     * 默认为 "default"
     */
    easingFunction:
      | "default"
      | "linear"
      | "easeInCubic"
      | "easeOutCubic"
      | "easeInOutCubic";
    /**
     * 是否自动切换
     *
     * 默认为 false
     */
    autoplay: string | boolean;
    /**
     * 当前所在滑块的 index
     *
     * 默认为 0
     */
    current: number;
    /**
     * 当前所在滑块的 item-id ，不能与 current 被同时指定
     */
    currentItemId: string;
    /**
     * 自动切换时间间隔
     *
     * 默认为 3000
     */
    interval: number;
    /**
     * 滑动动画时长（Android平台仅autoplay模式下生效）
     *
     * 默认为 500
     */
    duration: number;
    /**
     * 是否采用衔接滑动
     *
     * 默认为 false
     */
    circular: string | boolean;
    /**
     * 滑动方向是否为纵向
     *
     * 默认为 false
     */
    vertical: string | boolean;
    /**
     * 控制是否回弹效果
     *
     * 默认为 true
     */
    rebound: boolean;
    /**
     * 前边距，可用于露出前一项的一小部分，接受 px 和 rpx 值
     *
     * 默认为 "0px"
     */
    previousMargin: string;
    /**
     * 后边距，可用于露出后一项的一小部分，接受 px 和 rpx 值
     *
     * 默认为 "0px"
     */
    nextMargin: string;
    /**
     * 同时显示的滑块数量
     */
    displayMultipleItems: number;
    /**
     * 自动高度。设置为 true 时，swiper 高度会随当前 item 的高度变化而变化。
     *
     * 默认为 false
     */
    autoHeight: string | boolean;
    /**
     * 控制是否回弹效果
     *
     * 默认为 false
     */
    disableBounce: string | boolean;
    /**
     * 指示点绑定的 class
     */
    indicatorClass: string;
    /**
     * 当前选中的指示点绑定的 class
     */
    indicatorActiveClass: string;
    /**
     * 指示点样式
     */
    indicatorStyle: string;
    /**
     * 当前选中的指示点样式
     */
    indicatorActiveStyle: string;
    /**
     * current 改变时会触发 change 事件，event.detail = {current: current, source: source}
     */
    onChange?: (event: UniSwiperChangeEvent) => void;
    /**
     * swiper-item 的位置发生改变时会触发 transition 事件，event.detail = {dx: dx, dy: dy}
     */
    onTransition?: (event: UniSwiperTransitionEvent) => void;
    /**
     * 动画结束时会触发 animationfinish 事件，event.detail = {current: current, source: source}
     */
    onAnimationfinish?: (event: UniSwiperAnimationFinishEvent) => void;
  }>;

type _Swiper = DefineComponent<_SwiperProps>;

/** 滑块视图容器实例 */
type _SwiperInstance = InstanceType<_Swiper>;

export type {
  _Swiper as Swiper,
  _SwiperInstance as SwiperInstance,
  _SwiperProps as SwiperProps,
};

declare global {
  namespace UniHelper {
    /** 滑块视图容器属性 */
    export type SwiperProps = _SwiperProps;
    /**
     * 滑块视图容器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/swiper.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Swiper = _Swiper;
    /** 滑块视图容器实例 */
    export type SwiperInstance = _SwiperInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 滑块视图容器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/swiper.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    swiper: _Swiper;
  }
}
