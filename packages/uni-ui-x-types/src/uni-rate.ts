import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-rate.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniRateProps = CommonProps &
  Partial<{
    /**
     * 当前评分，取值范围 0~5 的数字
     */
    value?: number;
    /**
     * v-model 绑定值，支持双向绑定，优先级高于 value
     */
    modelValue?: number;
    /**
     * 是否显示完整 5 颗星。为 true 时用灰星填充未选中位置；为 false 时仅显示亮星，性能更高但不支持点击交互
     */
    full?: boolean;
    /**
     * 是否只读，为 true 时不响应点击评分（full 为 false 时始终只读）
     */
    readonly?: boolean;
    /**
     * 灰星是否使用镂空样式（☆），为 false 时使用实心灰星（★）
     */
    plain?: boolean;
    /**
     * 灰星（未选中）的自定义样式类
     */
    starClass?: any;
    /**
     * 亮星（选中）的自定义样式类
     */
    starActiveClass?: any;
    /**
     * 字间距 (px)
     */
    letterSpacing?: number;
    /**
     * 触发 change 事件
     */
    onChange?: (value: number) => void;
  }>;
type _UniRate = DefineComponent<_UniRateProps>;
/** UniRate 实例 */
type _UniRateInstance = InstanceType<_UniRate>;

export type {
  _UniRate as UniRate,
  _UniRateInstance as UniRateInstance,
  _UniRateProps as UniRateProps,
};

declare global {
  namespace UniHelper {
    /** UniRate 属性 */
    export type UniRateProps = _UniRateProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-rate.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniRate = _UniRate;
    /** UniRate 实例 */
    export type UniRateInstance = _UniRateInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-rate.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-rate": _UniRate;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-rate.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-rate": _UniRateProps;
    }
  }
}
