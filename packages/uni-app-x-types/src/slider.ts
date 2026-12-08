import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";
import type { UniSliderChangeEvent } from "./events";

/**
 * 滑动选择器
 *
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/slider.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _SliderProps = CommonProps &
  Partial<{
    /**
     * 表单的控件名称，作为键值对的一部分与表单(form组件)一同提交
     */
    name: string;
    /**
     * 是否禁用
     *
     * 默认为 false
     */
    disabled: boolean;
    /**
     * slider 最小值
     *
     * 默认为 0
     */
    min: number;
    /**
     * slider 最大值
     *
     * 默认为 100
     */
    max: number;
    /**
     * slider 步长，取值必须大于 0，并且可被(max - min)整除
     *
     * 默认为 1
     */
    step: number;
    /**
     * slider 当前取值
     *
     * 默认为 0
     */
    value: number;
    /**
     * slider 滑块左侧已选择部分的线条颜色 (vapor 模式请使用 track-active-class)
     *
     * 默认为 "#007aff"
     */
    activeBackgroundColor: string;
    /**
     * slider 背景条的颜色 (vapor 模式请使用 track-class)
     *
     * 默认为 "#e9e9e9"
     */
    backgroundColor: string;
    /**
     * slider 滑块的大小，取值范围为 12 - 28 (vapor 模式请使用 thumb-class)
     *
     * 默认为 28
     */
    blockSize: number | null;
    /**
     * slider 的滑块背景颜色 (vapor 模式请使用 thumb-class)
     */
    foreColor: string;
    /**
     * 是否显示当前 value
     *
     * 默认为 false
     */
    showValue: boolean;
    /**
     * *(color)*背景条的颜色（请使用 backgroundColor）
     */
    color: any;
    /**
     * *(color)*已选择的颜色（请使用 activeColor）
     */
    selectedColor: any;
    /**
     * slider 背景条样式类名
     */
    trackClass: string;
    /**
     * slider 滑块左侧已选择部分的线条样式类名
     */
    trackActiveClass: string;
    /**
     * slider 滑块样式类名
     */
    thumbClass: string;
    /**
     * 滑块左侧已选择部分的线条颜色。
     *
     * 默认为 "#007aff"
     */
    activeColor: string;
    /**
     * 滑块的颜色。已废弃，请改用 foreColor。
     *
     * 默认为 "#ffffff"
     */
    blockColor: string;
    /**
     * 完成一次拖动后触发的事件，event.detail = {value: value}
     */
    onChange?: (event: UniSliderChangeEvent) => void;
    /**
     * 拖动过程中触发的事件，event.detail = {value: value}
     */
    onChanging?: (event: UniSliderChangeEvent) => void;
  }>;

type _Slider = DefineComponent<_SliderProps>;

/** 滑动选择器实例 */
type _SliderInstance = InstanceType<_Slider>;

export type {
  _Slider as Slider,
  _SliderInstance as SliderInstance,
  _SliderProps as SliderProps,
};

declare global {
  namespace UniHelper {
    /** 滑动选择器属性 */
    export type SliderProps = _SliderProps;
    /**
     * 滑动选择器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/slider.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type Slider = _Slider;
    /** 滑动选择器实例 */
    export type SliderInstance = _SliderInstance;
  }
}

declare module "vue" {
  export interface GlobalComponents {
    /**
     * 滑动选择器
     *
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/slider.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    slider: _Slider;
  }
}
