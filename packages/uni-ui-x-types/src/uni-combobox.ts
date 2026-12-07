import type { DefineComponent } from "vue";
import type { CommonProps } from "./common";

/**
 * ***
 * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-combobox.html)
 * |
 * [Netlify 使用说明](https://uni-typed.netlify.app/)
 * |
 * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
 */
type _UniComboboxProps = CommonProps &
  Partial<{
    /**
     * 候选字符串数组
     *
     * 默认为 []
     */
    options?: string[];
    /**
     * 当前值，支持 v-model 双向绑定
     *
     * 默认为 ""
     */
    modelValue?: string;
    /**
     * 占位文字
     *
     * 默认为 ""
     */
    placeholder?: string;
    /**
     * 是否禁用
     *
     * 默认为 false
     */
    disabled?: boolean;
    /**
     * 非弹出区域自定义样式类
     *
     * 默认为 ""
     */
    fieldClass?: any;
    /**
     * 右侧箭头自定义样式类
     *
     * 默认为 ""
     */
    arrowClass?: any;
    /**
     * 候选浮层外层自定义样式类
     *
     * 默认为 ""
     */
    optionsViewClass?: any;
    /**
     * 候选浮层内容自定义样式类
     *
     * 默认为 ""
     */
    optionsContentClass?: any;
    /**
     * 候选项文字自定义样式类
     *
     * 默认为 ""
     */
    optionTextClass?: any;
    /**
     * 候选项高亮自定义样式类
     *
     * 默认为 ""
     */
    optionTextHighlightClass?: any;
    /**
     * 候选项高亮行自定义样式类
     *
     * 默认为 ""
     */
    optionRowHighlightClass?: any;
    /**
     * 单选模式结果文字自定义样式类
     *
     * 默认为 ""
     */
    resultTextClass?: any;
    /**
     * 触发 selectchange 事件
     */
    onSelectchange?: (value: string) => void;
  }>;
type _UniCombobox = DefineComponent<_UniComboboxProps>;
/** UniCombobox 实例 */
type _UniComboboxInstance = InstanceType<_UniCombobox>;

export type {
  _UniCombobox as UniCombobox,
  _UniComboboxInstance as UniComboboxInstance,
  _UniComboboxProps as UniComboboxProps,
};

declare global {
  namespace UniHelper {
    /** UniCombobox 属性 */
    export type UniComboboxProps = _UniComboboxProps;
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-combobox.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    export type UniCombobox = _UniCombobox;
    /** UniCombobox 实例 */
    export type UniComboboxInstance = _UniComboboxInstance;
  }
}
declare module "vue" {
  export interface GlobalComponents {
    /**
     * ***
     * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-combobox.html)
     * |
     * [Netlify 使用说明](https://uni-typed.netlify.app/)
     * |
     * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
     */
    "uni-combobox": _UniCombobox;
  }
}
// 3.3 <= Vue
declare module "vue/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      /**
       * ***
       * [👉🏻点击查看组件文档](https://doc.dcloud.net.cn/uni-app-x/component/uni-ui-x/uni-combobox.html)
       * |
       * [Netlify 使用说明](https://uni-typed.netlify.app/)
       * |
       * [Cloudflare 使用说明](https://uni-typed.pages.dev/)
       */
      "uni-combobox": _UniComboboxProps;
    }
  }
}
