import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-number-box.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniNumberBoxProps = CommonProps &
  Partial<{
    /**
     * 输入框当前值，不使用 v-model 时通过该属性传入初始值
     *
     * 默认为 1
     */
    value?: number;
    /**
     * v-model 绑定值，支持双向绑定
     *
     * 默认为 1
     */
    modelValue?: number;
    /**
     * 允许输入的最小值
     *
     * 默认为 0
     */
    min?: number;
    /**
     * 允许输入的最大值
     *
     * 默认为 100
     */
    max?: number;
    /**
     * 每次点击加/减按钮改变的步长，支持小数
     *
     * 默认为 1
     */
    step?: number;
    /**
     * 是否禁用组件，禁用时输入框和加减按钮都不可操作
     *
     * 默认为 false
     */
    disabled?: boolean;
    /**
     * 加减按钮的自定义样式类
     *
     * 默认为 ""
     */
    btnClass?: any;
    /**
     * 输入框的自定义样式类
     *
     * 默认为 ""
     */
    inputClass?: any;
    /**
     * 加减按钮内部图标的自定义样式类
     *
     * 默认为 ""
     */
    iconClass?: any;
    /**
     * 触发 change 事件
     */
    onChange?: (value: number) => void;
    /**
     * 触发 blur 事件
     */
    onBlur?: (event: any) => void;
    /**
     * 触发 focus 事件
     */
    onFocus?: (event: any) => void;
  }>;
type _UniNumberBox = DefineComponent<_UniNumberBoxProps>;
/** UniNumberBox 实例 */
type _UniNumberBoxInstance = InstanceType<_UniNumberBox>;

export type {
  _UniNumberBox as UniNumberBox,
  _UniNumberBoxInstance as UniNumberBoxInstance,
  _UniNumberBoxProps as UniNumberBoxProps,
};

declare global {
  namespace UniHelper {
    /** UniNumberBox 属性 */
    export type UniNumberBoxProps = _UniNumberBoxProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-number-box.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniNumberBox = _UniNumberBox;
    /** UniNumberBox 实例 */
    export type UniNumberBoxInstance = _UniNumberBoxInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-number-box.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-number-box": _UniNumberBox;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-number-box.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-number-box": _UniNumberBoxProps;
    }
  }
}
